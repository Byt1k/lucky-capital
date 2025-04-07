#!/bin/bash

set -e  # Exit immediately on error

# Variables
ENV_FILE=".env"
DEV_ENV_FILE=".env.development"
DB_CONTAINER="backend-postgres-1"
KEYCLOAK_URL="http://localhost:8080"
ADMIN_USER="admin@test.com"
ADMIN_PASSWORD="admin"
REALM="LuckyCapital"

# Functions
echo_log() { echo "[INFO] $1"; }
echo_error() { echo "[ERROR] $1" >&2; }
save_env_var() {
    local key=$1
    local value=$2
    grep -q "^$key=" "$ENV_FILE" && sed -i "s|^$key=.*|$key=$value|" "$ENV_FILE" || echo "$key=$value" >> "$ENV_FILE"
}

# Load .env if it exists
[ -f "$ENV_FILE" ] && source "$ENV_FILE"

# Pass BUILD_CONFIGURATION=Development
export BUILD_CONFIGURATION="Development"
export ASPNETCORE_ENVIRONMENT="Development"

# User input: action selection
echo "Select an action:"
echo "1) Run (Only start WebAPI)"
echo "2) Update (Only pull the latest image)"
echo "3) Setup (Full setup from scratch)"
read -p "Enter your choice (1/2/3): " ACTION

# Credentials input (only for Update or Setup) if not already set
if [[ "$ACTION" == "2" || "$ACTION" == "3" ]]; then
    if [[ -z "$GITLAB_USERNAME" || -z "$GITLAB_PASSWORD" ]]; then
        read -p "GitLab Username: " GITLAB_USERNAME
        read -sp "GitLab Password: " GITLAB_PASSWORD && echo ""
    fi
    save_env_var "GITLAB_USERNAME" "$GITLAB_USERNAME"
    save_env_var "GITLAB_PASSWORD" "$GITLAB_PASSWORD"
fi

# Port input (only for Run or Setup)
if [[ "$ACTION" == "1" || "$ACTION" == "3" ]]; then
    [[ -z "$WEBAPI_PORT" ]] && read -p "Port for WebAPI: " WEBAPI_PORT && save_env_var "WEBAPI_PORT" "$WEBAPI_PORT"
fi

# Run WebAPI
if [[ "$ACTION" == "1" ]]; then
    echo_log "Starting WebAPI..."
    docker run --rm -it \
        --env-file "$DEV_ENV_FILE" \
        -e BUILD_CONFIGURATION=Development \
        -e ASPNETCORE_ENVIRONMENT=Development \
        -p "$WEBAPI_PORT:8080" \
        --add-host=host.docker.internal:host-gateway \
        gitlab.lucky.capital:5050/lucky-capital/webapi-project/webapi:latest
    exit 0
fi

# Pull latest image (for Update or Setup)
echo_log "Logging into GitLab..."
docker login gitlab.lucky.capital:5050 -u "$GITLAB_USERNAME" -p "$GITLAB_PASSWORD"
echo_log "Pulling the latest WebAPI image..."
docker pull gitlab.lucky.capital:5050/lucky-capital/webapi-project/webapi:latest

# Exit if action is Update
[[ "$ACTION" == "2" ]] && exit 0

# Setup: Ask for force update
read -p "Force update? Removes all previous data from backend. (y/n): " FORCE_UPDATE
if [[ "$FORCE_UPDATE" == "y" ]]; then
    echo_log "Stopping and removing containers..."
    docker compose -f docker-compose.Development.yml down

    echo_log "Removing all Docker volumes..."
    docker volume rm $(docker volume ls -q) || true
    docker volume prune -f
fi

# Create .env.development if missing
if [[ ! -f "$DEV_ENV_FILE" ]]; then
    echo_log "Creating $DEV_ENV_FILE..."
    cat <<EOL > "$DEV_ENV_FILE"
# Development environment variables
ASPNETCORE_ENVIRONMENT=Development
BUILD_CONFIGURATION=Development

# Connection strings
ConnectionStrings__Database=Host=host.docker.internal;Port=5432;Database=postgres;Username=postgres;Password=postgres;

# Authentication
Authentication__Schemes__Bearer__Authority=http://localhost:8080/realms/LuckyCapital
Authentication__Schemes__Bearer__ValidIssuer=http://localhost:8080/realms/LuckyCapital

# Keycloak
Keycloak__auth-server-url=http://host.docker.internal:8080

# Keycloak Admin CLI
KeycloakAdminCli__Realm=master
KeycloakAdminCli__ClientId=admin-cli
KeycloakAdminCli__Username=admin@test.com
KeycloakAdminCli__Password=admin

# Logging
Serilog__WriteTo__2__Args__serverUrl=http://host.docker.internal:5341
Serilog__WriteTo__2__Args__apiKey=''

# NowPayments (optional configuration)
Integrations__PaymentGateways__NowPayments__BaseUrl=https://api.nowpayments.io/v1
Integrations__PaymentGateways__NowPayments__ApiKey=''
Integrations__PaymentGateways__NowPayments__IpnSecretKey=''
Integrations__PaymentGateways__NowPayments__AccountEmail=
Integrations__PaymentGateways__NowPayments__AccountPassword=

# Admin seed
Admin__AccountId=1
Admin__Email=admin@test.com
Admin__Name=Admin
Admin__Telegram=@admin
Admin__Password=admin
EOL
fi

# Start infrastructure services
echo_log "Starting infrastructure services..."
docker compose -f docker-compose.Development.yml up -d

# Wait for Keycloak (Retry every 5 seconds)
echo_log "Waiting for Keycloak..."
until [[ "$(curl -s -o /dev/null -w "%{http_code}" "$KEYCLOAK_URL/realms/master")" == "200" ]]; do
    echo_log "Retrying in 5 seconds..."
    sleep 5
done
echo_log "Keycloak is ready!"

# Initialize database if needed
if [[ "$(docker exec "$DB_CONTAINER" psql -U postgres -d postgres -tAc "SELECT 1 FROM information_schema.tables WHERE table_schema='public' LIMIT 1;")" != "1" ]]; then
    echo_log "Initializing database..."
    cat db.sql | docker exec -i "$DB_CONTAINER" psql -U postgres -d postgres
fi

# Keycloak setup (Retry every 5 seconds)
echo_log "Fetching Keycloak access token..."
while true; do
    TOKEN=$(curl -s -X POST "$KEYCLOAK_URL/realms/master/protocol/openid-connect/token" \
        -H "Content-Type: application/x-www-form-urlencoded" \
        -d "username=$ADMIN_USER" -d "password=$ADMIN_PASSWORD" -d "grant_type=password" -d "client_id=admin-cli" | \
        grep -o '"access_token":"[^"]*' | cut -d '"' -f 4)
    if [[ -n "$TOKEN" ]]; then
        break
    fi
    echo_log "Retrying Keycloak token fetch in 5 seconds..."
    sleep 5
done

echo_log "Fetching user ID for $ADMIN_USER..."
USER_ID=$(curl -s -X GET "$KEYCLOAK_URL/admin/realms/master/users?username=$ADMIN_USER" \
    -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" | \
    grep -o '"id":"[^"]*' | cut -d '"' -f 4)

if [[ -z "$USER_ID" ]]; then
    echo_error "Failed to retrieve user ID."
    exit 1
fi

echo_log "Updating admin user..."
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" -X PUT "$KEYCLOAK_URL/admin/realms/master/users/$USER_ID" \
    -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
    -d "{\"username\": \"$ADMIN_USER\", \"email\": \"$ADMIN_USER\"}")

[[ "$RESPONSE" != "204" ]] && echo_error "Failed to update admin user." && exit 1
echo_log "Admin user updated."

# Configure SMTP
echo_log "Configuring SMTP for realm $REALM..."
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" -X PUT "$KEYCLOAK_URL/admin/realms/$REALM" \
    -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
    -d '{"smtpServer": {"host": "mailhog", "port": "1025"}}')

[[ "$RESPONSE" != "204" ]] && echo_error "Failed to configure SMTP." && exit 1
echo_log "SMTP configured."

# Start WebAPI
echo_log "Starting WebAPI..."
docker run --rm -it \
    --env-file "$DEV_ENV_FILE" \
    -e BUILD_CONFIGURATION=Development \
    -e ASPNETCORE_ENVIRONMENT=Development \
    -p "$WEBAPI_PORT:8080" \
    --add-host=host.docker.internal:host-gateway \
    gitlab.lucky.capital:5050/lucky-capital/webapi-project/webapi:latest
