import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import UploadReport from './pages/UploadReport';
import ViewReport from './pages/ViewReport';
import api, { setAuthToken } from './api/apiClient';

function App(){
  useEffect(()=> {
    const token = localStorage.getItem('hm_token');
    if(token) setAuthToken(token);
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/upload" element={<UploadReport/>}/>
        <Route path="/reports/:id" element={<ViewReport/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
