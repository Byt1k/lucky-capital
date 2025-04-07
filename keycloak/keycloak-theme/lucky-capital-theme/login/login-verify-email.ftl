<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/svg+xml" href="${url.resourcesPath}/img/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${msg("emailVerifyTitle")}</title>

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

        <h2>${msg("emailVerifyTitle")}</h2>
        <p class="description">${msg("emailVerifyInstruction1")}</p>
        <p class="description">${msg("emailVerifyInstruction2")}</p>

        <#if !isAppInitiatedAction??>
            <p class="description">
                ${msg("emailVerifyInstruction3")}
                <br/>
                <a href="${url.loginAction}">${msg("doClickHere")}</a> ${msg("emailVerifyInstruction4")}
            </p>
        </#if>
    </div>
</body>
</html>