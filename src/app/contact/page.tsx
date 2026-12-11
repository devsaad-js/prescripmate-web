import type { Metadata } from 'next'
import en from '@/locales/en.json'
import { ContactView } from '@/views/ContactView'

export const metadata: Metadata = { title: en.meta.contact.title, description: en.meta.contact.description }

export default function Page() { return <ContactView /> }
