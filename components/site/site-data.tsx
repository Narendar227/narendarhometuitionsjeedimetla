export const SITE_URL = 'https://narendarhometuitions.com'

export const BUSINESS_NAME = 'Narendar Home Tuitions'
export const BRAND_NAME = 'Narendar Home Tuitions'
export const PRIMARY_AREA = 'Jeedimetla'
export const CITY = 'Jeedimetla'
export const REGION = 'Telangana'

export const PHONE_DISPLAY = '+91 63040 79622'
export const PHONE_RAW = '+916304079622'

export const WHATSAPP_NUMBER = '916304079622'
export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  `Hello ${BUSINESS_NAME}, I would like to ask about home tuition in ${PRIMARY_AREA}.`,
)

export function openWhatsApp(message: string): { opened: boolean; url: string } {
  const url = buildWhatsAppUrl(message)
  // Passing 'noopener' makes window.open always return null, which would hide popup blocking.
  const win = window.open(url, '_blank')
  if (win) win.opener = null
  return { opened: win !== null, url }
}

export const LOCATION = 'GF95+PP Hyderabad, Telangana'
export const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=GF95%2BPP+Hyderabad%2C+Telangana'
export const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=GF95%2BPP%20Hyderabad%2C%20Telangana&output=embed'

export const SERVICE_AREAS = ['Jeedimetla'] as const

export const NEARBY_ENQUIRY_AREAS = [
  'Chintal',
  'Quthbullapur',
  'Suchitra',
  'Kompally',
  'Subhash Nagar',
  'Suraram',
  'Gajularamaram',
  'Shapur Nagar',
] as const
