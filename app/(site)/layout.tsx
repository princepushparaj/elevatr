import { getTenantConfig } from '@/lib/tenant'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { notFound } from 'next/navigation'

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const config = await getTenantConfig()
  
  if (!config) {
    notFound()
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header config={config} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer config={config} />
    </div>
  )
}