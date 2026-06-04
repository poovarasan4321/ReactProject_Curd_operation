import React from 'react'
import { Link, Outlet } from 'react-router-dom'


const NavBar = () => {
    return (
        <div>
            <nav className='h-20 bg-blue-400 text-white font-semibold flex p-4 justify-between items-center  shadow-lg'>

                <div>
                    <p className='text-xl text-bold'><span className='text-olive-950 text-2xl mr-1'>Curd</span>Operation</p>

                </div>
                <aside className='flex gap-3'>
                    <li className='list-none hover:bg-white hover:text-black p-1 rounded'><Link to={"/"}>Home</Link></li>
                    <li className='list-none hover:bg-white hover:text-black p-1 rounded'><Link to={"/allusers"}>All Users</Link></li>
                    <li className='list-none hover:bg-white hover:text-black p-1 rounded'><Link to={"/allnewuser"}>Add New Users</Link></li>
                </aside>
            </nav>

            <main>
                <Outlet></Outlet>
            </main>

        </div>
    )
}

export default NavBar


