import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import EmployeeDashboard from './Task1/EmployeeDashboard'
import Header from './Task1/Header'
import Footer from './Task1/Footer'
import ShoppingDashboard from './Task2/ShoppingDashboard'
import StudentDashboard from './Task3/StudentDashboard'
import TaskDashboard from './Task4/TaskDashboard'


function App() {
  return (
    <div>
      <Header />
      <EmployeeDashboard />
      <Footer />
      {/* <ShoppingDashboard /> */}
      {/* <StudentDashboard /> */}
      {/* <TaskDashboard /> */}
    </div>
  )
}

export default App
