import type { Metadata } from 'next'
import HomePage from '../../components/HomePage'
import { portfolio } from '../../portfolio'

// Reached only through a direct link, so keep it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function SearchDirectLinkPage() {
  return <HomePage nw projects={portfolio.nwsProjects} />
}
