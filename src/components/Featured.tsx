import { featuredProducts } from '@/data'
import Image from 'next/image'
import React from 'react'

export default function Featured() {
    return (
        <div className='sc w-screen overflow-x-scroll text-red-500 '>
            <div className='w-max flex '>
                {featuredProducts.map((item) => {
                    return <div key={item.id} className='w-screen h-[60vh] flex flex-col items-center justify-around p-4 hover:bg-fuchsia-50 transition-all duration-400 md:w-[50vw] xl:w-[33vw] xl:h-[90vh]'>
                        {item.img && (
                            <div className='relative flex-1 w-full hover:rotate-[60deg] transition-all duration-500 '>
                                <Image src={item.img} alt='' fill className='object-contain' />
                            </div>)}
                        <div className='flex-1 flex flex-col items-center justify-center gap-4 text-center'>
                            <h1 className='text-xl font-bold uppercase xl:text-2xl 2xl:text-3xl'> {item.title} </h1>
                            <p className='p-4 2x1:p-8'>{item.desc}</p>
                            <span className='text-xl font-bold'>${item.price}</span>
                            <button className='ordBtn bg-red-500 text-white p-2 rounded-md'>Add to Cart</button>
                        </div>
                    </div>
                })}
            </div>
        </div>
    )
}
