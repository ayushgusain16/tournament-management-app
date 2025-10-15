import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TableComponent from './components/Table'
import FormComponent from './components/Form'
import Layout from './components/Layout'
import HomeComponent from './components/Home'
import { EmployeeProvider } from './context/EmployeeContext'
import './App.css'

function App() {
  return (
    <EmployeeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<HomeComponent />} />
          <Route path="form" element={<FormComponent />} />
          <Route path="table" element={<TableComponent />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </EmployeeProvider>
  )
}

export default App
