import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Preloader from '../components/Preloader'

const LayoutOne = () => {
  return (
    <div className='min-h-screen font-body flex flex-col bg-[#F5F5EB] overflow-x-hidden'>
      <Preloader>
        
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>

      </Preloader>
    </div>
  )
}

export default LayoutOne