import React from 'react'
import reliabilitySrc from '../../../public/3.jpg'
import Hero from '@/components/hero'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Reliability',
  description: 'Professional Cloud Hosting',
}

export default function Reliability() {
  return (
    <Hero 
      altText="Reliability" 
      content="Reliability" 
      imgUrl={reliabilitySrc} 
    />
  )
}
