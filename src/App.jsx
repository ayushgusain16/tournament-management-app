import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import FilterComponent from './components/FilterComponent'
import TableComponent from './components/TableComponent'
import FormComponent from './components/FormComponent'
import HomeComponent from './components/HomeComponent'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeComponent />}>
          <Route index element={
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "calc(100vh - 120px)" }}>
              <div className="text-center">
                <h1 className="display-4">Welcome to Tournament Software</h1>
                <p className="lead">Manage your tournament entries and view results easily.</p>
              </div>
            </div>
          } />
          <Route path="form" element={<FormComponent />} />
          <Route path="table" element={
            <>
              <FilterComponent />
              <TableComponent />
            </>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
