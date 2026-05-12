import { getSettings } from '@/sanity/lib/client'
import HomeTypography from '@/components/HomeTypography'

export default async function HomePage() {
  const settings = await getSettings().catch(() => null)

  const externalLinks = {
    whatTheThing: settings?.externalLinks?.whatTheThing || '#',
    instagram: settings?.externalLinks?.instagram || '#',
  }

  return <HomeTypography externalLinks={externalLinks} />
}
