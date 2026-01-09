import { useState } from 'react'
import './App.css'
import Dashboard from './Pages/Dashboard/Dashboard'
import { Route, Routes } from 'react-router'
import MainLayout from './Pages/MainLayout'
import Students from './Pages/Students'
import Applications from './Pages/Applications'
import SearchCourses from './Pages/SearchCourses'
import Wallet from './Pages/Wallet'
import CommissionPayments from './Pages/CommissionPayments'
import AlliedServicesIcon from './Pages/AlliedServices'
import LearningResources from './Pages/LearningResources'
import QuickLinks from './Pages/QuickLinks'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />} >
          <Route index element={<Dashboard />} />
          <Route path='/students' element={<Students />} />
          <Route path='/applications' element={<Applications />} />
          <Route path='/search-courses' element={<SearchCourses />} />
          <Route path='/wallet' element={<Wallet />} />
          <Route path='/commission-payments' element={<CommissionPayments />} />
          <Route path='/allied-services' element={<AlliedServicesIcon />} />
          <Route path='/learning-resources' element={<LearningResources />} />
          <Route path='/quick-links' element={<QuickLinks />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
