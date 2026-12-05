import { useState } from 'react'
import Frontview from './Frontview'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Signup from './signup page/Signup'

function App() {

  const router = createBrowserRouter([
    {path:"/", element: <Frontview/>},
    {path:"/home", element: <Frontview/>},
    {path:"/signin", element: <Signup/>}
  ])

  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
