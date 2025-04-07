<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <link rel="icon" type="image/svg+xml" href="${url.resourcesPath}/img/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${msg("resetPasswordTitle")}</title>
    <meta charset="UTF-8">
    <title>${msg("title")}</title>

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
        <h2>${msg("forgotPassword")}</h2>
        <p class="description">${msg("forgotPasswordDescription")}</p>

        <form id="kc-reset-password-form" action="${url.loginAction}" method="post" class="form">
            <div class="input <#if errorMessage??>error</#if>">
                <label>${msg("inputEmail")}</label>
                <input type="text" laceholder="user@gmail.com" id="username" name="username">

                <#if errorMessage??>
                    <p class="errorMessage">${msg("")}</p>
                </#if>
            </div>
            <div class="actions">
                <input type="submit" class="btn primary" value="${msg("recoverPassword")}">
                <a href="${url.loginUrl}" class="btn secondary">${msg("signIn")}</a>
            </div>
        </form>

        <div class="sign-up">
            <p>${msg("noAccount")}</p>
            <a href="${client.baseUrl}sign-up" class="btn outlined">${msg("signUp")}</a>
        </div>
    </div>
</body
</html>