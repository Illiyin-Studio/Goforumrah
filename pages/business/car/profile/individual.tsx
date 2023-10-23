import Layout from '@/components/layout'
import React, { useState, useRef } from 'react'
import { useRouter } from 'next/router';
import ReactDOM from 'react-dom';
import Navbar from '@/components/layout/navbar'
import SVGIcon from '@/components/elements/icons'
import { Icons, Images, Services } from '@/types/enums'

export default function InsuranceDocumentUpload() {
  return (
    <Layout>
      <div className="business-profile">
        <Navbar showHelp={false} hideAuthButtons={true} showCurrency={true} lightMode={true} showNotification={true} loggedIn={true} />
        <ProfileHeader />
        <div className="container">
          <CompanyDocument />
        </div>
      </div>
    </Layout>
  )
};

const ProfileHeader = () => {
  const router = useRouter();
  return (
    <section className='business-profile__header'>
      <div className='container'>
        <div className='business-profile__header-inner'>
          <button onClick={() => router.back()} className='business-profile__header-back'>
            <SVGIcon src={Icons.ArrowLeft} height={24} width={24} />
            <h4>Individual Identification Document</h4>
          </button>
          <button type='button' className='btn btn-sm btn-success'>Save</button>
        </div>
      </div>
    </section>
  )
}

const CompanyDocument = () => {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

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
  };

  const handleFileInputChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles([...files, ...selectedFiles]);
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
  };

  return (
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
    </div>
  );
}

