import React, { useEffect, useState } from 'react'
import TodoList from './components/TodoList'
import { v4 as uuidv4 } from 'uuid';
import Swal from 'sweetalert2';

// import Section from './components/Section'



const App = () => {



  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(todoString)
      setTodos(todos)
      console.log(todoString);



    }

  }, [])



  const savetolocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }



  const handleEdit = (e, id) => {
    console.log(`The id is ${id}`);
    let tdo = todos.filter(item => item.id === id)
    setTodo(tdo[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    savetolocalStorage()

  }


  const handleDelete = (e, id) => {
    console.log(`The id is ${id}`);
    let index = todos.findIndex(item => {
      return item.id === id
    })
    console.log(index);
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    savetolocalStorage()


  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    console.log(todos);
    savetolocalStorage()

  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    console.log(newTodos, todos);
    savetolocalStorage()

  }



  return (
    <div>
      <TodoList />
      <div className='md:container bg-violet-100 md:mx-auto my-5 rounded-xl p-5 pl-15 min-h-[80vh] md:w-[50%]'>
        <h1 className='font-bold text-4xl text-center'>MyTasks - Todo Management</h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-xl font-bold ml-1'>Add a Todo</h2>
          <div className="flex">
          <input onChange={handleChange} value={todo} className='bg-gray-300 w-full rounded-full px-5 py-1' type="text" />
          <button onClick={handleAdd} disabled={todo.length <= 2} className='bg-violet-800 hover:bg-violet-900 text-white text-sm mx-3 cursor-pointer px-4 py-1 rounded-2xl'>Add</button>
          </div>
        </div>
        <input className='my-4' id='show' onChange={toggleFinished} type="checkbox" checked={showFinished} />
        <label htmlFor="show">ShowFinished</label> 
        <div className='h-[1px] bg-black opacity-20 w-2/2 my-2 mx-auto'></div>
        <h2 className='text-lg font-bold'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todo to Display</div>}
          {todos.map(item => {
            return (

              (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between items-start w-full my-3">
                <div className='flex gap-3 ml-5 pr-3 grow max-w-[73%]'>
                  <input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" />
                  <div className={`break-words whitespace-normal overflow-hidden text-wrap w-full ${item.isCompleted ? "line-through" : ""}`} >{item.todo}</div>
                </div>
                <div className="button flex-shrink-0 flex ml-2">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-800 hover:bg-violet-900 text-white text-sm cursor-pointer px-3 py-1 rounded-md mx-1'>Edit</button>
                  <button
                    onClick={(e) => {
                      Swal.fire({
                        title: 'Are you sure?',
                        text: 'Do you really want to delete this item?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonText: 'Yes',
                        cancelButtonText: 'No',
                        confirmButtonColor: '#8b5cf6',
                        cancelButtonColor: '#d33',
                      }).then((result) => {
                        if (result.isConfirmed) {
                          handleDelete(e, item.id); // 
                        }
                      });
                    }} className='bg-violet-800 hover:bg-violet-900 text-white text-sm cursor-pointer px-3 py-1 rounded-md mx-1'
                  > Delete </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}

export default App
