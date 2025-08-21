"use client"
import { logout } from '@/lib/auth';
import { useSession } from 'next-auth/react';
import { Geist,Poppins } from 'next/font/google'
import Link from 'next/link'
const poppins = Poppins({
      subsets: ['latin'],
      display: 'swap', 
      variable: '--font-poppins', 
      weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
    });
const geist = Geist({
  subsets: ['latin'],
})

const Navbar = () => {
  const {data: session} = useSession()
  return (
    <div className='bg-white'>
        <div className='flex py-3 mt-5 px-50 justify-between '>
            <div className={geist.className + "text-black text-2xl font-bold "} >
                <Link href={'/'}>JOBS</Link>
            </div>
            <div className={'links flex gap-8 text-lg text-gray-600 ' + poppins.className}>
                <Link className='hover:text-gray-950' href={'/jobs'}>Browse Jobs</Link>
                {session ? <>
                <Link className='hover:text-gray-950' href={'/jobs/post'}>Post a Job</Link>
                <Link className='hover:text-gray-950' href={'/dashboard'}>Dashboard</Link>
                <button  className='hover:cursor-pointer hover:text-gray-950' onClick={logout}>Sign Out</button>
                </> : <Link className='hover:text-gray-950' href={'/auth/signin'}>Sign In</Link>}
                
            </div>
            
        </div>
        <div className='h-0.5 w-full bg-black/50'></div>
    </div>
  )
}
export default Navbar