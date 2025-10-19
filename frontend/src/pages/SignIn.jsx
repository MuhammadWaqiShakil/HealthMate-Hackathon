import React, { useState } from 'react';
import api, { setAuthToken } from '../api/apiClient';
import { useNavigate } from 'react-router-dom';

export default function SignIn(){
  const [form, setForm] = useState({ email:'', password:''});
  const nav = useNavigate();
  const onSubmit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('hm_token', data.token);
      setAuthToken(data.token);
      nav('/dashboard');
    } catch(err){
      alert(err.response?.data?.message || err.message);
    }
  };
  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold">Sign In</h2>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
        <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" required />
        <button className="btn">Sign in</button>
      </form>
    </div>
  );
}
