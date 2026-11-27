function parseOrigin(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.origin;
  } catch {
    return undefined;
  }
}

function localAsset(value: string | undefined) {
  return value && /^\/(?!\/)[a-zA-Z0-9/_\-.]+$/.test(value) ? value : undefined;
}

function instagramUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const origin = parseOrigin(process.env.NEXT_PUBLIC_SITE_URL);
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');

export const site = {
  name: 'LJR Assessoria',
  description: 'Assessoria em planos de saúde para empresas, pessoas e famílias em Alfenas e região. Orientação na contratação e acompanhamento pós-venda.',
  origin,
  indexable: Boolean(origin && process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true'),
  whatsapp: phone && /^55\d{10,11}$/.test(phone) ? phone : undefined,
  instagram: instagramUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  logo: localAsset(process.env.NEXT_PUBLIC_LOGO_PATH),
  socialImage: localAsset(process.env.NEXT_PUBLIC_OG_IMAGE_PATH),
  region: 'Alfenas, Minas Gerais',
} as const;

export const navigation = [
  { label: 'Início', href: '/' },
  { label: 'Empresas', href: '/planos-empresariais' },
  { label: 'Para você', href: '/planos-individuais' },
  { label: 'Famílias', href: '/planos-familiares' },
  { label: 'Assessoria', href: '/assessoria' },
  { label: 'Quem somos', href: '/quem-somos' },
] as const;

export const publicRoutes = ['/', ...navigation.slice(1).map(item => item.href), '/contato'] as const;
