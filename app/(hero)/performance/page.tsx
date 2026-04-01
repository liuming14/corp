import React from 'react'
import performanceSrc from '../../../public/2.jpg'
import Hero from '@/components/hero'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Performance',
  description: 'Professional Cloud Hosting',
}

export default function Performance() {
  return (
    <Hero 
      altText="Performance" 
      content="Performance" 
      imgUrl={performanceSrc} 
    />
  )
}
