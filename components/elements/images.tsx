import React from 'react'
import Image, { ImageProps } from 'next/image'
import { Images } from '@/types/enums'

export const BlurPlaceholderImage = (props: ImageProps) => {
  return (
    <Image {...props} placeholder="blur" blurDataURL={Images.Placeholder} />
  )
}