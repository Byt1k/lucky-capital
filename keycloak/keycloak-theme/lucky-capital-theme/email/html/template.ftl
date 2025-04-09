<#macro emailLayout>
<html lang="${locale.language}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Lucky Capital</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet"
    />
</head>
<body style="background: #EEF2FF; padding: 0; margin: 0; box-sizing: border-box; font-family: Montserrat, sans-serif; line-height: 100%;">
    <table style="width: 100%; border-spacing: 0">
        <thead>
            <tr>
                <td style="background: #2972FF; border-radius: 16px 0 0 16px">
                    <img
                        src="https://static.lucky-capital.site/img/white-logo.png"
                        alt="white-logo"
                        width="82"
                        height="30"
                        style="display: block; margin-left: 20px;"
                    >
                </td>
                <td style="background: #2972FF; border-radius: 0 16px 16px 0">
                    <img
                        src="https://static.lucky-capital.site/img/bg-logo.png"
                        alt="bg-logo"
                        width="138"
                        height="77"
                        style="display: block; margin-left: auto; margin-right: 20px;"
                    >
                </td>
            </tr>
        </thead>
        <tbody style="text-align: center; font-size: 12px; font-weight: 500; color: #80848E">
            <tr>
                <td colspan="2" style="padding: 40px 20px">

                    <#nested>

                </td>
            </tr>
        </tbody>
        <tfoot style="font-size: 12px; font-weight: 500;">
            <tr>
                <td style="border-top: 1px solid #2972FF1A; padding: 20px 0 40px 20px;">
                    <p style="margin: 0 0 12px; color: #0E1E46; display: none">${msg("support")}</p>
                    <a href="tel:+79911231212" style="font-weight: 600; color: #2972FF; display: block; text-decoration: none; margin-bottom: 8px; display: none">
                        +7 991 123 12 12
                    </a>
                    <a href="mailto:LuckyCapital@mail.com" style="font-weight: 600; color: #2972FF; display: block; text-decoration: none; display: none">
                        LuckyCapital@mail.com
                    </a>
                </td>
                <td style="border-top: 1px solid #2972FF1A; padding: 20px 20px 40px 0;">
                    <img
                        src="https://static.lucky-capital.site/img/logo.png"
                        alt="logo"
                        width="83"
                        height="31"
                        style="display: block; margin: 0 0 20px auto"
                    >
                    <button style="background: none; border: none; display: block; margin-left: auto; max-width: max-content; font-size: 10px; color: #80848E; display: none">
                        ${msg("unsubscribe")}
                    </a>
                </td>
            </tr>
        </tfoot>
    </table>
</body>
</html>
</#macro>