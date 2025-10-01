import Link from 'next/link';
export default function Home() {
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='max-w-md w-full bg-white p-8 rounded shadow'>
        <h1 className='text-2xl font-semibold mb-4'>Welcome</h1>
        <p className='mb-6'>This is the frontend for the assignment. Please login or signup to continue.</p>
        <div className='flex gap-3'>
          <Link href='/login'><a className='px-4 py-2 bg-blue-600 text-white rounded'>Login</a></Link>
          <Link href='/signup'><a className='px-4 py-2 border rounded'>Signup</a></Link>
        </div>
      </div>
    </div>
  )
}
