import React, { useEffect, useRef } from 'react'

interface IProps {
  children?: React.ReactNode
  show: boolean,
  setShow: React.Dispatch<React.SetStateAction<boolean>>
}

const DropdownMenu = (props: IProps) => {
  const { children, show, setShow } = props

  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setShow(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [wrapperRef])

  return show && (
    <div ref={wrapperRef} className="dropdown-menu">DropdownMenu</div>
  )
}

export default DropdownMenu