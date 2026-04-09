import React from 'react'
import AdminAside from './AdminAside'
import { Outlet } from 'react-router-dom'

function AdminLayout() {
  return (
    <section className='mt-20' >
      


<AdminAside />

<div className="sm:ml-64  ">
   <Outlet />
</div>

    </section>
  )
}

export default AdminLayout
