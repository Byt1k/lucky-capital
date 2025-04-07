#!/bin/bash

# Set script variables
THEME_SOURCE_DIR="../keycloak/keycloak-theme/lucky-capital-theme"
THEME_DEST_DIR="/opt/keycloak/themes/lucky-capital-theme"
KEYCLOAK_URL="http://localhost:8080"
REALM="LuckyCapital"
ADMIN_USER="admin@test.com"
ADMIN_PASSWORD="admin"

# Helper function to log messages
echo_log() {
    echo "[INFO] $1"
}

echo_error() {
    echo "[ERROR] $1"
    exit 1
}

# Main execution
echo_log "Starting theme installation process..."

# Ensure the theme source directory exists
if [[ ! -d "$THEME_SOURCE_DIR" ]]; then
    echo_error "The theme directory $THEME_SOURCE_DIR does not exist."
    exit 1
fi

# Copy the theme to the Keycloak container
echo_log "Copying the theme to Keycloak container..."
docker cp "$THEME_SOURCE_DIR" "$KEYCLOAK_CONTAINER:$THEME_DEST_DIR"

# Step 1: Inform the user about manual theme configuration via the Keycloak Admin Console
echo_log "To set the theme manually in the Keycloak Admin Console, follow these steps:"
echo_log "1. Open your browser and go to the following URL: http://localhost:8080/admin/master/console/#/LuckyCapital/realm-settings/themes"
echo_log "2. Log in with the following admin credentials:"
echo_log "Username: $ADMIN_USER"
echo_log "Password: $ADMIN_PASSWORD"
echo_log "3. Once logged in, navigate to the 'Themes' tab."
echo_log "4. Set the 'Login Theme' to 'lucky-capital-theme'."
echo_log "5. Save your changes."

# Step 2: Reminder for manual login credentials
echo_log "Admin user credentials:"
echo_log "Username: $ADMIN_USER"
echo_log "Password: $ADMIN_PASSWORD"

# End message
echo_log "Please complete the theme setup manually via the Keycloak Admin Console."