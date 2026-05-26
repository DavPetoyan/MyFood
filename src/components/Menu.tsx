"use client"

import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import CartIcon from './CartIcon'


const links = [
    {
        id: 1, title: "Homepage", url: "/"
    },
    {
        id: 2, title: "Menu", url: "/menu"
    },
    {
        id: 3, title: "Working Hours", url: "/"
    },
    {
        id: 2, title: "Contact", url: "/"
    },
]

export default function Menu() {

    const [open, setOpen] = useState(false)


    // TEMPORARY

    const user = false

    return (
        <div>
            {!open ?
                (<Image src="/open.png" alt='' width={20} height={20} onClick={() => setOpen(true)} className='cursor-pointer'/>)
                :
                (<Image src="/close.png" alt='' width={20} height={20} onClick={() => setOpen(false)} className='cursor-pointer'/>)
            }
            {open && (<div className='bg-red-500 text-white absolute left-0 top-24 w-full h-[calc(100vh-6rem)] flex flex-col gap-8 items-center justify-center text-3x1 z-10'>
                {links.map((link) => <Link href={link.url} key={link.id} onClick={() => setOpen(false)} className='navItem'>{link.title}</Link>)}
                {!user ?
                    (<Link href="/login" onClick={() => setOpen(false)} className='navItem'>Login</Link>)
                    :
                    (<Link href="/orders" onClick={() => setOpen(false)} className='navItem'>Orders</Link>)
                }
                <Link href="/cart">
                <CartIcon />
                </Link>
            </div>)}
        </div>
    )
}
