import React from 'react'
import { useState } from 'react'


export default function AddTask({addItem}) {

const[text,setText]=useState('')

  const Add=()=>{

addItem(text)
setText('')
  }




  return (
    <div className='flex flex-col justify-center ml-auto mr-auto mt-2' > 
    
    <input
    placeholder='Add a task...'
    type='text'
    value={text}
    onChange={(e)=>setText(e.target.value)}
    className='border border-amber-950'
    />

    <button
    onClick={Add}
    className='bg-green-300  border-2  border-black  mt-1 hover:bg-green-400'>Submit</button>
    
   
    
    </div>
  )

}


