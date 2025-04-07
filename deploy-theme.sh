#!/bin/bash

# Arguments from CI/CD
SERVER_IP=$1
DEPLOY_USER=$2
ID_RSA=$3
ENVIRONMENT=$4  # "staging" or "production"

# Validate inputs
if [[ -z "$SERVER_IP" || -z "$DEPLOY_USER" || -z "$ID_RSA" || -z "$ENVIRONMENT" ]]; then
  echo "Error: Missing required arguments."
  exit 1
fi

# Ensure the SSH key exists
if [[ ! -f "$ID_RSA" ]]; then
  echo "Error: SSH key file not found at $ID_RSA"
  exit 1
fi

# Derived variables
THEME_SOURCE="./keycloak/keycloak-theme/lucky-capital-theme"
REMOTE_TMP_PATH="/home/$DEPLOY_USER/tmp"

# Set Keycloak container name based on environment
if [[ "$ENVIRONMENT" == "production" ]]; then
  KEYCLOAK_CONTAINER_NAME="infra-production-keycloak-production-1"
elif [[ "$ENVIRONMENT" == "staging" ]]; then
  KEYCLOAK_CONTAINER_NAME="infra-staged-keycloak-staged-1"
else
  echo "Error: Invalid environment. Use 'staging' or 'production'."
  exit 1
fi

KEYCLOAK_THEMES_PATH_IN_DOCKER_CONTAINER="/opt/keycloak/themes"
REMOTE_SERVER="$DEPLOY_USER@$SERVER_IP"

echo "Starting theme deployment to $REMOTE_SERVER for $ENVIRONMENT environment"

# Ensure the remote tmp directory exists
ssh -i "$ID_RSA" -o StrictHostKeyChecking=no "$REMOTE_SERVER" "mkdir -p $REMOTE_TMP_PATH"

# Transfer theme files to the remote server's tmp folder
scp -i "$ID_RSA" -o StrictHostKeyChecking=no -r "$THEME_SOURCE" "$REMOTE_SERVER:$REMOTE_TMP_PATH"

# Move the theme into the Keycloak container
ssh -i "$ID_RSA" -o StrictHostKeyChecking=no "$REMOTE_SERVER" <<EOF
  echo "Copying theme into the Keycloak container for $ENVIRONMENT..."
  docker cp $REMOTE_TMP_PATH/lucky-capital-theme $KEYCLOAK_CONTAINER_NAME:$KEYCLOAK_THEMES_PATH_IN_DOCKER_CONTAINER
EOF

echo "Keycloak theme deployment complete."
