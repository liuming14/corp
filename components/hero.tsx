import Image, { StaticImageData } from 'next/image'
import React from 'react'

interface IProps {
  altText: string;
  content: string;
  imgUrl: StaticImageData;
}

export default function Hero(props: IProps) {
  return (
    <div className='h-screen relative w-full'>
      <div className='absolute inset-0 w-full h-full -z-10'>
        <Image src={props.imgUrl} alt={props.altText} fill objectFit='cover'/>
        <div className='absolute inset-0 bg-linear-to-r from-black to-transparent w-full h-full' ></div>
      </div>
      <div className='flex justify-center pt-48'>
        <h1 className='text-white text-6xl'>{props.content}</h1>
      </div>
    </div>
  )
}
