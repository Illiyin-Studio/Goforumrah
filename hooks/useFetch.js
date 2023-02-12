import React, { useEffect, useState } from 'react'

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN

const useFetch = (endpoint) => {
  const [data, setData] = useState({ data: null, error: null })
  const [loading, setLoading] = useState(false)

  useEffect(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`)
      if (res.status !== 200) throw new Error(res.statusText)

      const json = await res.json()
      const { status, data, message } = json
      if (!status) throw new Error(message)

      setData((prevState) => ({ ...prevState, data }))
    } catch (error) {
      console.error(error)
      setData({ data: null, error: error.code || error.message || "Unknown error" })
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading }
}

export default useFetch