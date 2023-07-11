import React, { useState } from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import SVGIcon from '../elements/icons'
import { Icons } from '@/types/enums'

interface RFHInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  register?: UseFormRegisterReturn
  error?: string
  success?: string
  info?: string
  customClasses?: string
}

export const RFHInput = ({ register, error, success, info, customClasses, ...props }: RFHInputProps) => {
  const [open, setOpen] = useState<boolean>(false)
  const isPasswordField = props?.type === 'password'

  return (
    <div className="form-control-wrapper">
      <div className={`form-control-field ${isPasswordField ? 'form-control-field--has-icon' : ''} ${error ? 'form-control-field--error' : (success ? 'form-control-field--success' : '')}`}>
        <input {...props} {...register} type={isPasswordField ? (open ? 'text' : 'password') : props?.type} className={`${customClasses !== undefined ? customClasses : 'form-control'}`} />

        {isPasswordField && (
          <div onClick={() => setOpen(prevState => !prevState)} className="form-control-icon">
            <SVGIcon src={open ? Icons.Eye /* Icons.EyeSlash */ : Icons.Eye} width={20} height={20} />
          </div>
        )}
      </div>

      {error ? (
        <div className="form-control-message form-control-message--error">{error}</div>
      ) : (success ? (
        <div className="form-control-message form-control-message--success">{success}</div>
      ) : (info && (
        <div className="form-control-message">{info}</div>
      )))}
    </div>
  )
}

interface RFHSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  register?: UseFormRegisterReturn
  error?: string
  success?: string
  info?: string
  customClasses?: string
  children: React.ReactNode
}

export const RFHSelect = ({ register, error, success, info, customClasses, children, ...props }: RFHSelectProps) => {
  return (
    <div className="form-control-wrapper">
      <div className={`form-control-field ${error ? 'form-control-field--error' : (success ? 'form-control-field--success' : '')}`}>
        <select {...props} {...register} className={`${customClasses !== undefined ? customClasses : 'form-control'}`} >
          {children}
        </select>
      </div>

      {error ? (
        <div className="form-control-message form-control-message--error">{error}</div>
      ) : (success ? (
        <div className="form-control-message form-control-message--success">{success}</div>
      ) : (info && (
        <div className="form-control-message">{info}</div>
      )))}
    </div>
  )
}
