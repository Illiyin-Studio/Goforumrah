import React from 'react'

const HeadTags = (props) => {
  let { title, description, thumbnail } = props

  title = title || 'GoForUmrah - Your Umrah Partner'
  description = description || 'Your Umrah Partner'
  thumbnail = thumbnail || ''

  return (
    <>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={thumbnail} />
      <meta property="og:type" content="website" />

      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta property="twitter:image" content={thumbnail} />
      <meta name="twitter:card" content="summary_large_image" />

      <link rel="icon" href="/favicon.ico" />
    </>
  )
}

export default HeadTags