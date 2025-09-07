import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todoSlice'

function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()
  
  const addTodoHandler = (e) => {
    e.preventDefault()
    dispatch(addTodo(input))
    setInput('')
  }
  
  return (
    <div className="max-w-2xl mx-auto p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (input.trim() !== '') {
            addTodoHandler(e)
          }
        }}
        className="flex gap-4 mb-6"
      >
        <input
          type="text"
          className="flex-1 px-4 py-3 text-gray-200 bg-gray-800 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-600 transition-all duration-200 text-base placeholder-gray-400"
          placeholder="Add a new todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-100 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 border border-gray-600"
        >
          Add Todo
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-2 ">
        <span className="text-amber-100">Quick Add:</span>
        {['Buy groceries 🛒', 'Exercise 💪', 'Read a book 📚', 'Call mom 📞'].map((suggestions) => {
          return (
            <button
              key={suggestions}
              onClick={() => setInput(suggestions)}
              className="border-2 border-gray-600 rounded-3xl bg-gray-700 px-3 py-1 text-yellow-400 hover:cursor-pointer hover:bg-gray-600 transition-all"
            >
              {suggestions}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default AddTodo
