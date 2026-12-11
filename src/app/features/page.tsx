import type { Metadata } from 'next'
import en from '@/locales/en.json'
import { FeaturesView } from '@/views/FeaturesView'

export const metadata: Metadata = { title: en.meta.features.title, description: en.meta.features.description }

export default function Page() { return <FeaturesView /> }
