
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
import ProductsList from './Day3Task/ProductList'
import Page1 from './Day3Task/Page1'
import Page2 from './Day3Task/Page2'
import Page3 from './Day3Task/Page3'
import Page4 from './Day3Task/Page4'

import { Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <div>

      <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
        <div className="container-fluid">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link active" to="/page1">Page1</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/page2">Page2</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/page3">Page3</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/page4">Page4</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/products">Products</Link>
            </li>

          </ul>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/page1" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />
        <Route path="/page3" element={<Page3 />} />
        <Route path="/page4" element={<Page4 />} />
        <Route path="/products" element={<ProductsList />} />
      </Routes>


      {/* <ProductsList /> */}
      {/* <Header />
      <EmployeeDashboard />
      <Footer /> */}
      {/* <ShoppingDashboard /> */}
      {/* <StudentDashboard /> */}
      {/* <TaskDashboard /> */}

    </div>
  )
}

export default App
