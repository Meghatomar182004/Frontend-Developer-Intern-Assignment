import axios from 'axios';
import { useEffect, useState } from 'react';
import { getToken } from '../lib/auth';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState('');

  useEffect(()=> {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/me`, {
      headers: { Authorization: 'Bearer ' + getToken() }
    });
    setProfile(res.data);
    setName(res.data.name || '');
  }

  async function updateProfile(e) {
    e.preventDefault();
    const res = await axios.put(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/me`, { name }, {
      headers: { Authorization: 'Bearer ' + getToken() }
    });
    setProfile(res.data);
    alert('Profile updated');
  }

  if (!profile) return <div className='p-6'>Loading...</div>

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-md mx-auto bg-white p-6 rounded shadow'>
        <h1 className='text-lg font-semibold mb-4'>Profile</h1>
        <div className='mb-2'>Email: {profile.email}</div>
        <form onSubmit={updateProfile}>
          <input value={name} onChange={e=>setName(e.target.value)} className='w-full p-2 border mb-2' placeholder='Name'/>
          <button className='px-4 py-2 bg-blue-600 text-white rounded'>Save</button>
        </form>
      </div>
    </div>
  )
}
