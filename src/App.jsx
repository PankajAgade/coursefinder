import { useState } from 'react'
import './App.css'
import Dashboard from './Pages/Dashboard/Dashboard'
import { Route, Routes } from 'react-router'
import MainLayout from './Pages/MainLayout'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />} >
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
