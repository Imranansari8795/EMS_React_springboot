
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import EmployeeComponent from './components/EmployeeComponent'

function App() {
 

  return (
    <>
    <BrowserRouter>
      <HeaderComponent />
      <Routes>
        // https://localhost:3000
        <Route path='/' element={<ListEmployeeComponent />} />

        // https://localhost:3000/employees
        <Route path='/employees' element={<ListEmployeeComponent />} />

        // https://localhost:3000/add-employee
        <Route path='/add-employee' element={<EmployeeComponent />} />

        // https://localhost:3000/edit-employee
        <Route path='/edit-employee/:id' element={<EmployeeComponent />} />

        // https://localhost:3000/delete-employee/:id
        <Route path='/delete-employee/:id' element={ <ListEmployeeComponent />} />
      </Routes>
      
      <FooterComponent />
    </BrowserRouter>
    </>
  )
}

export default App
