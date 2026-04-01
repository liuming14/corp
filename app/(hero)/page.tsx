import Image from 'next/image'
import React from 'react'
import homeSrc from '../../public/1.jpg'
import Hero from '@/components/hero'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Professional Cloud Hosting',
}

export default function Page() {
  return (
    <Hero 
      altText="Home" 
      content="Professional Cloud Hosting" 
      imgUrl={homeSrc} 
    />
  )
}
