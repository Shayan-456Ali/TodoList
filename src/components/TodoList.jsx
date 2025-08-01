import React from 'react'

const TodoList = () => {
  return (
    <nav className='flex justify-around items-center bg-slate-700 text-white h-12'>
      <div className="logo">
        <span className='font-bold cursor-pointer text-xl mx-8'>iTask</span>
      </div>
      <ul className='flex gap-8 mx-9'>
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>Your Task</li>
      </ul>
    </nav>
  )
}

export default TodoList
