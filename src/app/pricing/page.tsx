import type { Metadata } from 'next'
import en from '@/locales/en.json'
import { PricingView } from '@/views/PricingView'

export const metadata: Metadata = { title: en.meta.pricing.title, description: en.meta.pricing.description }

export default function Page() { return <PricingView /> }
