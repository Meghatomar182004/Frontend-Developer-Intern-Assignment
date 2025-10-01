import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function Signup() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();

  async function onSubmit(data) {
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/signup`, data);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <form onSubmit={handleSubmit(onSubmit)} className='max-w-md w-full bg-white p-8 rounded shadow'>
        <h1 className='text-2xl font-semibold mb-4'>Signup</h1>
        <input {...register('name')} placeholder='Name' className='w-full p-2 border mb-2'/>
        <input {...register('email')} placeholder='Email' type='email' className='w-full p-2 border mb-2'/>
        <input {...register('password')} placeholder='Password' type='password' className='w-full p-2 border mb-4'/>
        <button className='w-full py-2 bg-green-600 text-white rounded'>Create account</button>
      </form>
    </div>
  )
}
