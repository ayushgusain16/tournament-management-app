import { Dropdown, InputGroup } from 'react-bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { useState } from 'react'
import '../../App.css'

const FilterComponent = ({ onSearchChange, onAgeFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedAge, setSelectedAge] = useState('all')

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearchChange(value)
  }

  const handleAgeFilter = (ageRange) => {
    setSelectedAge(ageRange)
    onAgeFilterChange(ageRange)
  }
  return (
    <div className="container mt-4">
      <div className="row justify-content-end align-items-center">
        <div className="col-12 col-md-6 col-lg-5 mb-0 d-flex justify-content-end gap-2">
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" id="filter-dropdown" className="shadow-sm">
              <i className="bi bi-funnel"></i> Filter by Age
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={() => handleAgeFilter('all')} active={selectedAge === 'all'}>All Ages</Dropdown.Item>
              <Dropdown.Item onClick={() => handleAgeFilter('16-25')} active={selectedAge === '16-25'}>16-25 years</Dropdown.Item>
              <Dropdown.Item onClick={() => handleAgeFilter('26-35')} active={selectedAge === '26-35'}>26-35 years</Dropdown.Item>
              <Dropdown.Item onClick={() => handleAgeFilter('35+')} active={selectedAge === '35+'}>Above 35 years</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
          <InputGroup style={{ maxWidth: '300px' }}>
            <InputGroup.Text className="bg-white border-secondary">
              <i className="bi bi-search"></i>
            </InputGroup.Text>
            <input
              type="text"
              placeholder="Search..."
              className="form-control shadow-sm border-secondary"
              style={{ borderLeft: 'none' }}
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </InputGroup>
        </div>
      </div>
    </div>
  )
}

export default FilterComponent
