import React from 'react'

function Filter(
   {setFilter,filter}
) {
  return (
    <div className='flex mt-2'>
    <button className={`bg-red-300  border-2  border-black  ml-8 pl-4 pr-8 pt-0.5 pb-0.5 
    ${filter==='all'?
      'bg-red-600':'bg-red-300'
    }
    `}
    onClick={()=>setFilter('all')}> 
      All
    </button>

<button className={`bg-red-300  border-2  border-black  ml-1 p-1
${filter==='completed'?
  'bg-red-600': 'bg-red-300'
}
`}
onClick={()=>setFilter('completed')}> 
      Completed
</button>

      <button className={`bg-red-300  border-2  border-black  ml-1 p-1
      ${filter=='pending'?
        'bg-red-600':'bg-red-300'
      }
      `}
      onClick={()=>setFilter('pending')}> 
      Incompleted
</button>


  </div>
  )
}

export default Filter