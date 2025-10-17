import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import './style.css';

function UploadPage({setData}) {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescFormat, setJobDescFormat] = useState('');
  const [jobDescImages, setJobDescImages] = useState([]);
  const [jobDescText, setJobDescText] = useState('');
  const [jobDescPdf, setJobDescPdf] = useState(null);
  const [isloading, setisLoading] = useState(false)

  const navigate = useNavigate();

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
    } 
    else
       {
      alert('Please upload a PDF file only');
    }
  };

  const handleJobDescUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      alert('Maximum 5 images allowed');
      return;
    }
    setJobDescImages(files);
  };

  const handleJobDescPdfUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setJobDescPdf(file);
    } else {
      alert('Please upload a PDF file only');
    }
  };

  const handleSubmit = async (e) => {

    try{

        e.preventDefault();
        if (!resumeFile || !jobDescFormat || 
            (jobDescFormat === 'images' && jobDescImages.length === 0) || 
            (jobDescFormat === 'pdf' && !jobDescPdf) || 
            (jobDescFormat === 'text' && !jobDescText.trim())) {
          alert('Please fill all fields');
          return;
        }
        setisLoading(true);

        const formData = new FormData();

        formData.append('resume-pdf', resumeFile);
        
        if (jobDescFormat === 'text') {
          formData.append('jd-text', jobDescText);
          
          const response = await fetch('http://localhost:5050/text-format', {
            method:'POST',
            body: formData
          });
          
          const result = await response.json();
          setData(result.data.report);
          navigate(`/analysed-result/${result.data._id}`, {replace:true});
          
        } 
        else if (jobDescFormat === 'images') {
          jobDescImages.forEach(file => formData.append('jd-images', file));
          
          const response = await fetch('http://localhost:5050/image-format', {
            method:'POST',
            body: formData
          });
          
          const result = await response.json();
          setData(result.data.report);
          navigate(`/analysed-result/${result.data._id}`, {replace:true});
        } 
        else if (jobDescFormat === 'pdf') {
          formData.append('jd-pdf', jobDescPdf);
          
          const response = await fetch('http://localhost:5050/pdf-format', {
            method:'POST',
            body: formData
          });
          
          const result = await response.json();
          setData(result.data.report);
          navigate(`/analysed-result/${result.data._id}`, {replace:true});
        }

    }
    catch(error){

        console.log(error.message)
    }
    finally{
        setisLoading(false)
    }

  };

  return (
    <div className="app">
      <div className="container">
        <h1>Resume Analyzer</h1>
        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <label>Upload Resume (PDF only)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleResumeUpload}
              className="file-input"
            />
            {resumeFile && <span className="file-name">{resumeFile.name}</span>}
          </div>

          <div className="input-group">
            <label>Job Description Format</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  value="pdf"
                  checked={jobDescFormat === 'pdf'}
                  onChange={(e) => setJobDescFormat(e.target.value)}
                />
                PDF Format
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="images"
                  checked={jobDescFormat === 'images'}
                  onChange={(e) => setJobDescFormat(e.target.value)}
                />
                Images Format (Max 5)
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="text"
                  checked={jobDescFormat === 'text'}
                  onChange={(e) => setJobDescFormat(e.target.value)}
                />
                Text Format
              </label>
            </div>
          </div>

          {jobDescFormat === 'images' && (
            <div className="input-group">
              <label>Upload Job Description Images (Max 5)</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleJobDescUpload}
                className="file-input"
              />
              {jobDescImages.length > 0 && (
                <div className="file-list">
                  {jobDescImages.map((file, index) => (
                    <span key={index} className="file-name">{file.name}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {jobDescFormat === 'pdf' && (
            <div className="input-group">
              <label>Upload Job Description PDF</label>
              <input
                type="file"
                accept=".pdf"
                onChange={handleJobDescPdfUpload}
                className="file-input"
              />
              {jobDescPdf && <span className="file-name">{jobDescPdf.name}</span>}
            </div>
          )}

          {jobDescFormat === 'text' && (
            <div className="input-group">
              <label>Enter Job Description</label>
              <textarea
                value={jobDescText}
                onChange={(e) => setJobDescText(e.target.value)}
                className="text-area"
                placeholder="Paste your job description here..."
                rows={8}
              />
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={isloading}>
            {isloading ? 'Analyzing...' : 'Analyze Resume'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadPage;