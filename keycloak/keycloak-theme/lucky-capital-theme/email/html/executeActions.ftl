<#outputformat "plainText">
    <#assign requiredActionsText>
        <#if requiredActions??>
            <#list requiredActions>
                <#items as reqActionItem>
                    ${msg("requiredAction.${reqActionItem}")}<#sep>, </#sep>
                </#items>
            </#list>
        </#if>
    </#assign>
</#outputformat>

<#import "template.ftl" as layout>
<@layout.emailLayout>
    <h1 style="font-size: 26px; font-weight: 700; margin-bottom: 20px; color: #0E1E46; line-height: 100%;">
        ${msg("executeActionsTitle")}
    </h1>

    <p style="font-size: 16px; font-weight: 500; line-height: 100%;">
        ${msg("executeActionsText")}
    </p>

    <a
        href="${link}"
        target="_blank"
        rel="noreferrer"
        style="background: #2972FF; border-radius: 8px; padding: 16px 40px; text-decoration: none; color: #FFF; font-size: 14px; margin: 20px auto 8px; display: block; max-width: max-content"
    >
        ${msg("executeActionsLink")}
    </a>

    <#assign linkExpirationHours = linkExpiration / 60>
    <#assign linkExpirationRounded = linkExpirationHours?int>
    <p>${msg("linkExpiration", linkExpirationRounded)}</p>

    <p style="margin: 40px 0 12px;">${msg("linkNotSupported")}</p>
    <p style="padding: 12px; margin: 0 auto; border: 1px solid #2972FF; border-radius: 8px; word-break: break-all">
        ${link}
    </p>

    <p style="margin: 40px auto 12px; max-width: max-content">${msg("contactSupport")}:</p>
    <a
        href="https://t.me/+zqRWyUL0tSZiMzZi"
        target="_blank"
        rel="noreferrer"
        style="padding: 12px; display: block; max-width: max-content; border: 1px solid #2972FF; border-radius: 8px; margin: 0 auto; word-break: break-all"
    >
        https://t.me/+zqRWyUL0tSZiMzZi
    </p>
</@layout.emailLayout>