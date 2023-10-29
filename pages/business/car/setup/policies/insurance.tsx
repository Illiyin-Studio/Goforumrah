import Layout from '@/components/layout'
import React, { useState, useRef } from 'react'
import { useRouter } from 'next/router';
import ReactDOM from 'react-dom';
import Navbar from '@/components/layout/navbar'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'
import { useSession } from 'next-auth/react';
import { callAPI } from '@/lib/axiosHelper';

export default function InsuranceDocumentUpload() {
  return (
    <Layout>
      <div className="business-profile">
        <Navbar showHelp={false} hideAuthButtons={true} />
        <div className="container">
          <CompanyDocument />
        </div>
      </div>
    </Layout>
  )
};

const CompanyDocument = () => {
  const router = useRouter();

  const { data: session, status } = useSession();
  const id_car_business = (status === 'authenticated' || session) ? Number(session.user.id) : null

  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  const [test, setTest] = useState(null)

  const [formData, setFormData] = useState({
    id_car_business: id_car_business,
    files: []
  })

  const handleDragEnter = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);

    setFiles([...files, ...droppedFiles]);
    setFormData((prevState) => ({
      ...prevState,
      files: [...files, ...droppedFiles],
    }))

    console.log(droppedFiles);
  };

  const handleFileInputChange = (e) => {
    e.preventDefault()
    const selectedFiles = Array.from(e.target.files);
    setFiles([...files, ...selectedFiles]);
    setFormData((prevState) => ({
      ...prevState,
      files: [...files, ...selectedFiles],
    }))
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
    setFormData((prevState) => ({
      ...prevState,
      files: updatedFiles,
    }))
  };

  let hasError = false

  const [errorMessage, setErrorMessage] = useState({
    fileValidation: '',
  })

  const allowedFileTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

  const validateFileTypes = (files) => {
    for (const file of files) {
      if (!allowedFileTypes.includes(file.type)) {
        return false;
      }
    }
    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault()

    // Check file types
    if (!validateFileTypes(files)) {
      setErrorMessage({
        fileValidation: 'Please upload only PDF or DOC files.',
      });
      hasError = true
    } else {
      setErrorMessage({
        fileValidation: '',
      });
      hasError = false

      if (!hasError) {
        console.log('FormData : ', formData);

        const { ok, error } = await callAPI('/car-business/policies/store-insurance', 'POST', formData, true)
        if (ok) {
          router.push(`/business/car/setup/policies`)
          console.log('Success')
        }
        else {
          console.log(error)
        }
      }
    }

  }

  return (
    <div>
      <form onSubmit={onSubmit}>
        <section className='business-profile__header'>
          <div className='container'>
            <div className='business-profile__header-inner'>
              <button onClick={() => router.back()} className='business-profile__header-back'>
                <SVGIcon src={Icons.ArrowLeft} height={24} width={24} />
                <h4>Insurance Document</h4>
              </button>
              <button type='submit' className='btn btn-sm btn-success'>Save</button>
            </div>
          </div>
        </section>
        <div className='company'>
          <div
            className={`file-upload ${dragging ? 'dragging' : ''}`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {!files.length && (
              <div className='file-upload__inner'>
                <div className='file-upload__text'>
                  <p className='file-upload__text-title'>Upload Your Files</p>
                  <p className='file-upload__text-subtitle'>or drag and drop them here</p>
                </div>
                <input
                  type="file"
                  id="fileInput"
                  multiple
                  onChange={handleFileInputChange}
                  style={{ display: 'none' }}
                />
                <label htmlFor="fileInput" className="file-upload__button btn btn-sm btn-outline-success">
                  <SVGIcon src={Icons.Plus} height={20} width={20} />
                  Browse
                </label>
              </div>
            )}
            <ul className='file-upload__list'>
              {files.map((file, index) => (
                <li key={index} className='file-upload__list-item'>
                  {file.name}
                  <button onClick={() => handleRemoveFile(index)}>
                    <SVGIcon src={Icons.Cancel} height={24} width={24} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="form-control-message form-control-message--error">
            {errorMessage.fileValidation}
          </div>
        </div>
      </form>
    </div>
  );
}

