import '../App.css'
import { Dropdown, InputGroup } from 'react-bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'

const FilterComponent = () => {
  return (
    <div className="container mt-4">
      <div className="row justify-content-end align-items-center">
        <div className="col-12 col-md-6 col-lg-5 mb-0 d-flex justify-content-end gap-2">
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" id="filter-dropdown" className="shadow-sm">
              <i className="bi bi-funnel"></i> Filter by Age
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>gt-16 & lt-25</Dropdown.Item>
              <Dropdown.Item>gt-25 & lt-35</Dropdown.Item>
              <Dropdown.Item>gt-35</Dropdown.Item>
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
            />
          </InputGroup>
        </div>
      </div>
    </div>
  )
}

export default FilterComponent
