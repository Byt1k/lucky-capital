<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/svg+xml" href="${url.resourcesPath}/img/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${msg("updatePasswordTitle")}</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="${url.resourcesPath}/css/style.css">
</head>
<body>
    <div class="wrapper">
        <div class="locale-switcher">
            <#list locale.supported as lang>
                <a href="${lang.url}" class="item <#if locale.current == lang.label>selected</#if>">
                    <img src="${url.resourcesPath}/img/${lang.label}.png" alt="${lang.label}">
                </a>
            </#list>
        </div>

        <img src="${url.resourcesPath}/img/logo.svg" alt="logo" />

        <h2>${msg("updatePasswordTitle")}</h2>
        <p class="description">${msg("setNewPassword")}</p>

        <form id="kc-passwd-update-form" class="form" action="${url.loginAction}" method="post">
            <div class="input <#if messagesPerField.existsError('password')>error</#if>">
                <label>${msg("inputPassword")}</label>

                <div class="input-password">
                    <input type="password" id="password-new" name="password-new">

                    <span class="icon eye-close" aria-controls="password-new" data-password-toggle>
                        <img src="${url.resourcesPath}/img/eye-open.svg" alt="icon" class="open" />
                        <img src="${url.resourcesPath}/img/eye-close.svg" alt="icon" class="close" />
                    </span>
                </div>

                <#if messagesPerField.existsError('password')>
                    <p class="errorMessage">${kcSanitize(messagesPerField.get('password'))?no_esc}</p>
                </#if>
            </div>

            <div class="input <#if messagesPerField.existsError('password-confirm')>error</#if>">
                <label>${msg("inputPassword")}</label>

                <div class="input-password">
                    <input type="password" id="password-confirm" name="password-confirm">

                    <span class="icon eye-close" aria-controls="password-confirm" data-password-toggle>
                        <img src="${url.resourcesPath}/img/eye-open.svg" alt="icon" class="open" />
                        <img src="${url.resourcesPath}/img/eye-close.svg" alt="icon" class="close" />
                    </span>
                </div>

                <#if messagesPerField.existsError('password-confirm')>
                    <p class="errorMessage">${kcSanitize(messagesPerField.get('password-confirm'))?no_esc}</p>
                </#if>
            </div>

            <label class="checkbox">
                <input type="checkbox" id="logout-sessions" name="logout-sessions" value="on" checked>
                ${msg("logoutOtherSessions")}
            </label>

             <div class="actions">
                <input type="submit" class="btn primary" value="${msg("confirm")}">
            </div>
        </form>
    </div>

    <script type="module" src="${url.resourcesPath}/js/passwordVisibility.js"></script>
</body>
</html>