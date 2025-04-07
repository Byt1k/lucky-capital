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

        <#if message?has_content && message.summary == msg("emailSentMessage")>
            <h2>${msg("checkEmail")}</h2>
            <p class="description">
                ${msg("${message.summary}")}
            </p>
            <div class="actions">
                <a href="https://t.me/+zqRWyUL0tSZiMzZi" target="_blank" class="btn secondary">
                    <svg
                        width="15"
                        height="15"
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M13.0004 5.8999C13.505 6.19044 13.9141 6.62153 14.1778 7.14058C14.4416 7.65963 14.5486 8.24422 14.4859 8.82306C14.4231 9.40189 14.1933 9.94996 13.8244 10.4004C13.4555 10.8509 12.9635 11.1843 12.4084 11.3599C12.2122 12.2502 11.7179 13.0468 11.0072 13.6179C10.2965 14.1889 9.41209 14.5001 8.50041 14.4999H7.00041C6.8678 14.4999 6.74063 14.4472 6.64686 14.3535C6.55309 14.2597 6.50041 14.1325 6.50041 13.9999C6.50041 13.8673 6.55309 13.7401 6.64686 13.6463C6.74063 13.5526 6.8678 13.4999 7.00041 13.4999H8.50041C9.12103 13.5001 9.72644 13.3078 10.2333 12.9497C10.7401 12.5915 11.1234 12.085 11.3304 11.4999H11.0004C10.8678 11.4999 10.7406 11.4472 10.6469 11.3535C10.5531 11.2597 10.5004 11.1325 10.5004 10.9999V5.9999C10.5004 5.86729 10.5531 5.74012 10.6469 5.64635C10.7406 5.55258 10.8678 5.4999 11.0004 5.4999H11.5004C11.6624 5.4999 11.8214 5.5129 11.9774 5.5379C11.8648 4.42879 11.3446 3.40095 10.5175 2.65352C9.69034 1.9061 8.61522 1.49229 7.50041 1.49229C6.38561 1.49229 5.31048 1.9061 4.48336 2.65352C3.65623 3.40095 3.13598 4.42879 3.02341 5.5379C3.18116 5.51264 3.34066 5.49993 3.50041 5.4999H4.00041C4.13302 5.4999 4.2602 5.55258 4.35397 5.64635C4.44773 5.74012 4.50041 5.86729 4.50041 5.9999V10.9999C4.50041 11.1325 4.44773 11.2597 4.35397 11.3535C4.2602 11.4472 4.13302 11.4999 4.00041 11.4999H3.50041C2.83939 11.5006 2.19664 11.283 1.67201 10.8809C1.14738 10.4788 0.770257 9.91462 0.599227 9.27611C0.428198 8.6376 0.472841 7.96048 0.726221 7.34995C0.9796 6.73943 1.42753 6.22968 2.00041 5.8999C2.00041 4.44121 2.57987 3.04226 3.61132 2.01082C4.64277 0.979365 6.04172 0.399902 7.50041 0.399902C8.9591 0.399902 10.358 0.979365 11.3895 2.01082C12.4209 3.04226 13.0004 4.44121 13.0004 5.8999ZM3.50041 6.4999C2.96998 6.4999 2.46127 6.71062 2.0862 7.08569C1.71113 7.46076 1.50041 7.96947 1.50041 8.4999C1.50041 9.03034 1.71113 9.53904 2.0862 9.91412C2.46127 10.2892 2.96998 10.4999 3.50041 10.4999V6.4999ZM13.5004 8.4999C13.5004 7.96947 13.2897 7.46076 12.9146 7.08569C12.5396 6.71062 12.0308 6.4999 11.5004 6.4999V10.4999C12.0308 10.4999 12.5396 10.2892 12.9146 9.91412C13.2897 9.53904 13.5004 9.03034 13.5004 8.4999Z"
                            fill="#2972FF"
                        />
                    </svg>
                    ${msg("support")}
                </a>
            </div>

        <#else>
            <h2>${msg("login")}</h2>
            <p class="description">${msg("loginDescription")}</p>

            <form id="kc-form-login" action="${url.loginAction}" method="post" class="form">
                <div class="input <#if messagesPerField.existsError('username','password')>error</#if>">
                    <label>${msg("inputEmail")}</label>
                    <input type="text" id="username" name="username" placeholder="user@gmail.com">
                </div>

                <div class="input <#if messagesPerField.existsError('username','password')>error</#if>">
                    <label>${msg("inputPassword")}</label>

                    <div class="input-password">
                        <input type="password" id="password" name="password">

                        <span class="icon eye-close" aria-controls="password" data-password-toggle>
                            <img src="${url.resourcesPath}/img/eye-open.svg" alt="icon" class="open" />
                            <img src="${url.resourcesPath}/img/eye-close.svg" alt="icon" class="close" />
                        </span>
                    </div>

                    <#if message?has_content && message.type == "error">
                        <p class="errorMessage">${kcSanitize(messagesPerField.getFirstError('username','password'))?no_esc}</p>
                    </#if>
                </div>

                <label class="checkbox">
                    <input type="checkbox" id="rememberMe" name="rememberMe" value="on" />
                    ${msg("rememberMe")}
                </label>

                <div class="actions">
                    <input type="submit" class="btn primary" value="${msg("signIn")}">
                    <a href="${url.loginResetCredentialsUrl}" class="btn secondary">${msg("forgotPassword")}?</a>
                </div>
            </form>
        </#if>

        <div class="sign-up">
            <p>${msg("noAccount")}</p>
            <a href="${client.baseUrl}sign-up" class="btn outlined">${msg("signUp")}</a>
        </div>
    </div>

    <script type="module" src="${url.resourcesPath}/js/passwordVisibility.js"></script>
</body>
</html>