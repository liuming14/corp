import React from 'react'
import scaleSrc from '../../../public/4.jpg'
import Hero from '@/components/hero'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Scale',
  description: 'Professional Cloud Hosting',
}

export default function Scale() {
  return (
    <Hero 
      altText="Scale" 
      content="Scale" 
      imgUrl={scaleSrc} 
    />
  )
}
