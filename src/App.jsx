import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Provider } from 'react-redux'
import {store} from './app/store'
import AddTodo from './components/addTodo'
import Todos from './components/Todos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="bg-gray-900 min-h-screen">  
        <div className="container mx-auto py-8">
          <h1 className="text-4xl font-bold text-gray-100 text-center mb-8">
            📝 Todo-Redux
          </h1> 
          <Provider store={store}>
            <AddTodo/>
            <Todos/>
          </Provider>
        </div>
      </div>
    </>
  )
}

export default App
