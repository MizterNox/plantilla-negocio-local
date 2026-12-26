/**
 * Genera un enlace oficial de WhatsApp con mensaje prellenado y codificado.
 * Limpia espacios, guiones o signos "+" del número telefónico.
 *
 * @param {string} phone - Número con código de país (ej. "51999888777")
 * @param {string} text - Mensaje inicial prellenado
 * @returns {string} URL lista para usar en <a href="...">
 */
export function getWhatsAppLink(phone, text = '') {
  const cleanPhone = String(phone || '').replace(/\D/g, '')
  const query = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${cleanPhone}${query}`
}
