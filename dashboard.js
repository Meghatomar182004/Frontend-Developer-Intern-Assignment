import { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken, logout } from '../lib/auth';
import Link from 'next/link';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');

  useEffect(()=> {
    if (!getToken()) {
      window.location.href = '/login';
      return;
    }
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tasks`, {
      headers: { Authorization: 'Bearer ' + getToken() }
    });
    setTasks(res.data);
  }

  async function createTask(e) {
    e.preventDefault();
    await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tasks`, { title }, {
      headers: { Authorization: 'Bearer ' + getToken() }
    });
    setTitle('');
    fetchTasks();
  }

  async function deleteTask(id) {
    await axios.delete(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tasks/${id}`, {
      headers: { Authorization: 'Bearer ' + getToken() }
    });
    fetchTasks();
  }

  const filtered = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-4xl mx-auto'>
        <div className='flex justify-between items-center mb-4'>
          <h1 className='text-xl font-semibold'>Dashboard</h1>
          <div className='flex gap-3'>
            <Link href='/profile'><a className='px-3 py-1 border rounded'>Profile</a></Link>
            <button onClick={logout} className='px-3 py-1 border rounded'>Logout</button>
          </div>
        </div>

        <form onSubmit={createTask} className='mb-4 flex gap-2'>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder='Task title' className='flex-1 p-2 border'/>
          <button className='px-4 bg-green-600 text-white rounded'>Add</button>
        </form>

        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder='Search tasks' className='w-full p-2 border mb-4'/>

        <div className='space-y-2'>
          {filtered.map(t=>(
            <div key={t._id} className='p-3 bg-white rounded shadow flex justify-between items-center'>
              <div>
                <div className='font-medium'>{t.title}</div>
                <div className='text-sm text-gray-500'>{t.description}</div>
              </div>
              <div className='flex gap-2'>
                <button onClick={()=>deleteTask(t._id)} className='px-2 py-1 border rounded'>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
