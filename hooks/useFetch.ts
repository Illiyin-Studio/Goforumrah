import { getSession, useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import https from 'https'

const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
})

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN
const AXIOS_CONFIG = {
  httpsAgent
}

const useFetch = (url: string, method: string, payload?: any, authorized?: boolean) => {
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<string>('')
  const [ok, setOK] = useState<boolean>(false)
  const [loading, setLoading] = useState<Boolean>(false)

  useEffect(() => {
    setOK(!!error)
  }, [error])

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

      ; (async () => {
        try {
          setLoading(true)

          const authorization = authorized && await getSession()

          const response = await axios({
            ...AXIOS_CONFIG,
            headers: {
              'Content-Type': 'application/json',
              'Authorization': authorization && authorization?.user?.accessToken
            },
            url: BASE_URL + url,
            method,
            data: payload
          }).then((response) => {
            return {
              status: response.status,
              data: response.data
            }
          }).catch((error) => {
            return {
              status: error.status,
              data: error.response
            }
          })

          const { data } = response

          if (!signal.aborted) {
            setData((prevState) => ({ ...prevState, data }))
          }
        } catch (error) {
          if (!signal.aborted) {
            setError(typeof error === 'string' ? error || 'Unknown error' : (error?.code || error?.message || 'Unknown error'))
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
  }, [url, method, payload, authorized])

  return { error, ok, data, loading }
}

export default useFetch