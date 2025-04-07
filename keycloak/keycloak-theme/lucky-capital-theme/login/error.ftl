<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/svg+xml" href="${url.resourcesPath}/img/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${msg("somethingWentWrong")}</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="${url.resourcesPath}/css/style.css">
</head>
<body>
    <div class="wrapper">
        <img src="${url.resourcesPath}/img/logo.svg" alt="logo" />
        <h2>${msg("somethingWentWrong")}</h2>
        <p class="description">${kcSanitize(message.summary)?no_esc}</p>

        <#if skipLink??>
        <#else>
            <#if client?? && client.baseUrl?has_content>
                <div class="actions">
                    <a id="backToApplication" href="${client.baseUrl}" class="btn primary">
                        ${kcSanitize(msg("backToApplication"))?no_esc}
                    </a>
                </div>
            </#if>
        </#if>
    </div>
</body>
</html>