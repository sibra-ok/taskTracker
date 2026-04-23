import React from 'react'
import { useState } from 'react'
import AddTask from './AddTask'
import Filter from './Filter'

function Home() {

const [items,setItems]=useState([])
const [filter,setFilter]=useState("all")

const addItem=(text)=>{
  const newItem=
{
id: Date.now(),
checked: false,
text:text
}
setItems((prev)=>[...prev,newItem])
}

const checkbox=(id)=>{
  setItems((prev)=>prev.map((item)=>
  item.id===id?{...item,checked:!item.checked}
: item))
}

const FilteredTasks=
filter==="completed"
? items.filter((item)=>
  item.checked) : filter==="pending"
? items.filter((item)=>!
item.checked):items;

const remove=(id)=>{
  const UpdatedTask=
items.filter((item)=>{
  return item.id!==id
  
})
  setItems(UpdatedTask)
}

const [editingId, setEditingId] = useState(null);
const [editText, setEditText] = useState("");

const handleEditClick = (item) => {
  if (editingId === item.id) {
    
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, text: editText } : i
      )
    );
    setEditingId(null);
  } else {
    
    setEditingId(item.id);
    setEditText(item.text);
  }
};


  return (
    <div className='flex flex-col justify-center align-middle '>
<div  className='flex justify-center '>
  <Filter setFilter={setFilter} filter={filter}/>
</div>
<AddTask  addItem={addItem}/>

<div>
{FilteredTasks.map((item)=>(
  <div key={item.id} className='flex  justify-center mt-4 items-center'>
   <input
   className='text-2xl  font-semibold'
  value={editingId === item.id ? editText : item.text}
  disabled={editingId !== item.id}
  onChange={(e) => setEditText(e.target.value)}
/>

    <input
    type='checkbox'
    checked={item.checked}
    onChange={()=>checkbox(item.id)
 }/>

 <button onClick={() => handleEditClick(item)}
  className='border-2  bg-amber-100  text-black mr-2 ml-2 p-1.5'>
  {editingId === item.id ? "Save" : "Edit"}
</button>

 <button
 className='border-2  bg-red-500  text-black p-1'
 onClick={()=>remove(item.id)}>Delete</button>
  </div>

))}

</div>

    </div>
  )
}

export default Home