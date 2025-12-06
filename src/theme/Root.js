import React, { useEffect, useState } from 'react'
import { DocsSidebarProvider } from '@docusaurus/theme-common/internal'

export default function Root({ children }) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <DocsSidebarProvider>
      {children}
      {isClient && <SpeedInsightsWrapper />}
    </DocsSidebarProvider>
  )
}

// Wrapper component that only renders on client side
function SpeedInsightsWrapper() {
  const [SpeedInsights, setSpeedInsights] = useState(null)

  useEffect(() => {
    import('@vercel/speed-insights/react')
      .then((module) => {
        setSpeedInsights(() => module.SpeedInsights)
      })
      .catch((err) => {
        // Silently handle errors
        console.debug('Failed to load Speed Insights:', err)
      })
  }, [])

  if (!SpeedInsights) {
    return null
  }

  return <SpeedInsights />
}
