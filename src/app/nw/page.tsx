import type { Metadata } from 'next'
import HomePage from '../../components/HomePage'

// Reached only through a direct link, so keep it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function DirectLinkPage() {
  return <HomePage nw />
}
