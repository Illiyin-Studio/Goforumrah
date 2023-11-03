import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import styles from '../../../../../components/dropzone/index.module.scss'
import SVGIcon from '../../../../../components/elements/icons'
import { Icons } from '@/types/enums'

type ImageType = { name: string, url: string }

interface IProps {
  documents: ImageType[]
  setDocuments: React.Dispatch<React.SetStateAction<ImageType[]>>
}

const CustomDropzone = ({ documents, setDocuments }: IProps) => {

  const dropzoneOptions = {
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxFiles: 10,
    maxSize: 10000000,
    multiple: true,
    onDropAccepted: useCallback((acceptedFiles) => {
      acceptedFiles.forEach((file) => {
        const reader = new FileReader()

        reader.onabort = () => console.log('file reading was aborted')
        reader.onerror = () => console.log('file reading has failed')
        reader.onloadend = () => {
          setDocuments((prevState) => [...prevState, { name: file?.name || '', url: reader.result.toString() }])
        }
        reader.readAsDataURL(file)
      })

    }, []),
  }
  const { getRootProps: getRootPropsImages, getInputProps: getInputPropsImages } = useDropzone(dropzoneOptions)

  return (
    <>
      {documents.length > 0 ? (
        <>
          {!!documents.length && (
            <ul className='file-upload__list'>
              {documents.map((file, index) => (
                <li key={index} className='file-upload__list-item'>
                  {file.name}
                  <button onClick={() => {
                    setDocuments(documents.filter((_, i) => i !== index));
                  }}>
                    <SVGIcon src={Icons.Cancel} height={24} width={24} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className={styles.wrapper}>
          <div {...getRootPropsImages()} className={styles.dropzone}>
            <div>
              <div className={`${styles.heading} fs-lg fw-bold text-neutral-primary`}>
                Upload Your Files
              </div>
              <div>or drag and drop them here</div>
            </div>
            <div>
              <button type="button" className="file-upload__button btn btn-sm btn-outline-success">
                <SVGIcon src={Icons.Plus} width={24} height={24} />
                <span>Browse</span>
              </button>
            </div>
            <input {...getInputPropsImages()} />
          </div>
          {/* {!!documents.length && (
              <ul className='file-upload__list'>
                {documents.map((file, index) => (
                  <li key={index} className='file-upload__list-item'>
                    {file.name}
                    <button onClick={() => {
                      setDocuments(documents.filter((_, i) => i !== index));
                    }}>
                      <SVGIcon src={Icons.Cancel} height={24} width={24} />
                    </button>
                  </li>
                ))}
              </ul>
            )} */}
        </div>
      )}
    </>
  )
}

export default CustomDropzone

