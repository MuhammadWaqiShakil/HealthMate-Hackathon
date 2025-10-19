import React, { useState } from 'react';
import api from '../api/apiClient';
import { useNavigate } from 'react-router-dom';

export default function UploadReport(){
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if(!file) return alert('Select file');
    const form = new FormData();
    form.append('file', file);
    setUploading(true);
    try {
      const { data } = await api.post('/reports/upload', form, { headers: { 'Content-Type': 'multipart/form-data' }});
      alert('Uploaded and AI insight ready');
      nav(`/reports/${data.file._id}`);
    } catch(err){
      alert(err.response?.data?.message || err.message);
    } finally { setUploading(false); }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold">Upload Medical Report</h2>
      <form onSubmit={onSubmit} className="mt-4">
        <input type="file" accept=".pdf,image/*" onChange={e=>setFile(e.target.files[0])} />
        <button className="btn mt-3" disabled={uploading}>{uploading ? 'Uploading...' : 'Upload & Analyze'}</button>
      </form>
    </div>
  );
}
