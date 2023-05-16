import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN

const useFetch = (endpoint: RequestInfo | URL, option?: RequestInit) => {
  const [data, setData] = useState<{ data: any, error: Boolean }>({ data: null, error: false })
  const [loading, setLoading] = useState<Boolean>(false)
  const { data: { user }, status } = useSession()
  const headers: HeadersInit = { 'Content-Type': 'application/json' }

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

      ; (async () => {
        try {
          setLoading(true)

          const response = await fetch(BASE_URL + endpoint, { ...(option || {}), ...headers })
          if (response.status !== 200) throw new Error(response.statusText || `Error while fetching with ${response.status} code`)

          const { data, success, status_code } = await response.json()
          if (status_code !== 200) throw new Error(`Error while fetching with ${response.status} status code`)

          if (!signal.aborted) {
            setData((prevState) => ({ ...prevState, data }))
          }
        } catch (error) {
          if (!signal.aborted) {
            setData((prevState) => ({ ...prevState, error: true, data: typeof error === 'string' ? error || 'Unknown error' : (error.code || error.message || 'Unknown error') }))
          }
        } finally {
          if (!signal.aborted) {
            setLoading(false)
          }
        }
      })()

    return () => {
      abortController.abort()
    }
  }, [])

  return { data, loading }
}

export default useFetch