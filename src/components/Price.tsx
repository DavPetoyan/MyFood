"use client"

import React, { useEffect, useState } from 'react'

type Props = {
    price: number,
    id: number,
    options?: { title: string; additionalPrice: number }[];

}



export default function Price({ price, id, options }: Props) {

    const [total, setTotal] = useState(price)
    const [quantity, setQuantity] = useState(1)
    const [selected, setSelected] = useState(0)


    useEffect(() => {
        setTotal(quantity * (options ? price + options[selected].additionalPrice : price))
    }, [quantity, selected, options, price])

    return (
        <div className='flex flex-col gap-4'>
            <h2 className='text-2xl font-bold'>${total.toFixed(2)}</h2>
            <div className='flex gap-4'>
                {options?.map((option, index) => (
                    <button key={option.title} onClick={() => setSelected(index)} className='min-w-[6rem] cursor-pointer font-medium p-2 ring-1 ring-red-400 rounded-md hover:ring-red-700 transition-all duration-200' style={{ background: selected === index ? "rgb(248 113 113)" : "white", color: selected === index ? "white" : "red" }}>{option.title}</button>
                ))}
            </div>
            <div className='flex justify-between items-center '>

                <div className='flex justify-between w-full p-3 ring-1 ring-red-500'>
                    <span>Quantity</span>
                    <div className='flex gap-4 items-center font-medium'>
                        <button className='cursor-pointer' onClick={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}>{"<"}</button>
                        <span>{quantity} </span>
                        <button className='cursor-pointer' onClick={() => setQuantity(prev => (prev < 9 ? prev + 1 : 9))}>{">"}</button>
                    </div>
                </div>
                <button className='addBtn  uppercase w-56 font-medium  bg-red-500 text-white p-3  ring-red-500'>Add to Cart</button>
            </div>
        </div>
    )
}
