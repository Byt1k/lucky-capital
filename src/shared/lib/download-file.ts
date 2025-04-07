export const downloadFile = (url: string) => {
    const el = document.createElement('a')
    el.href = url
    el.download = ''
    document.body.appendChild(el)
    el.click()
    el.remove()
}
