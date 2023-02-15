import { useState, useEffect } from 'react'

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN

const useFetch = (endpoint: RequestInfo | URL, option?: RequestInit) => {
  const [data, setData] = useState<{ data: any, error: Boolean }>({ data: null, error: false })
  const [loading, setLoading] = useState<Boolean>(false)

  useEffect(() => {
    (async () => {
      setLoading(true)

      try {
        const response = await fetch(BASE_URL + endpoint, option || {})
        if (response.status !== 200) throw new Error(response.statusText || `Error while fetching with ${response.status} code`)

        // TODO: Just general helper, update it when the API is ready
        const data = await response.json()

        // const json = await response.json()
        // const { status, data, message } = json
        // if (!status) throw new Error(message)

        setData((prevState) => ({ ...prevState, data }))
      } catch (error) {
        setData((prevState) => ({ ...prevState, error: typeof error === 'string' ? error || 'Unknown error' : (error.code || error.message || 'Unknown error') }))
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return { data, loading }
}

export default useFetch