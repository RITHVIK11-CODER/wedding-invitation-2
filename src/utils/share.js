export function getShareUrl() {
  if (typeof window === 'undefined') {
    return ''
  }
  return window.location.href.split('#')[0]
}

export function getWhatsAppShareUrl(t) {
  const url = getShareUrl()
  const text = `${t.footer.whatsappMessagePrefix} ${url}`.trim()
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export async function copyToClipboard(text) {
  if (!text) return false

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to legacy textarea copy
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}
