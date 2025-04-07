<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/svg+xml" href="${url.resourcesPath}/img/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${msg("loginTitle")}</title>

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

        <h2>${message.summary}</h2>

        <#if requiredActions??>
            <#list requiredActions>
                <p class="description">
                    <#items as reqActionItem>${kcSanitize(msg("requiredAction.${reqActionItem}"))?no_esc}<#sep>, </#items>
                </p>
            </#list>
        </#if>

        <#if skipLink??>
        <#else>
            <div class="actions">
                <#if pageRedirectUri?has_content>
                    <a href="${pageRedirectUri}" class="btn secondary">${kcSanitize(msg("backToApplication"))?no_esc}</a>
                <#elseif actionUri?has_content>
                    <a href="${actionUri}" class="btn primary">${kcSanitize(msg("proceedWithAction"))?no_esc}</a>
                <#elseif (client.baseUrl)?has_content>
                    <a href="${client.baseUrl}" class="btn secondary">${kcSanitize(msg("backToApplication"))?no_esc}</a>
                </#if>
            </div>
        </#if>
    </div>
</body>
</html>