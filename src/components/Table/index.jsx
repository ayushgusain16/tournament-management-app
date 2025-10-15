import React from 'react'
import { useState } from 'react';
import Table from "react-bootstrap/Table";
import "bootstrap/dist/css/bootstrap.min.css";
import FilterComponent from "../Filter";
import { useEmployees } from "../../context/EmployeeContext";

const TableComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ageFilter, setAgeFilter] = useState('all');
  const { employees } = useEmployees();

  const handleSearch = (term) => {
    setSearchTerm(term.toLowerCase());
  };

  const handleAgeFilter = (filter) => {
    setAgeFilter(filter);
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.name.toLowerCase().includes(searchTerm) ||
      employee.department.toLowerCase().includes(searchTerm) ||
      employee.salary.toLowerCase().includes(searchTerm) ||
      employee.age.toString().includes(searchTerm);

    let matchesAge = true;
    if (ageFilter !== 'all') {
      if (ageFilter === '16-25') {
        matchesAge = employee.age >= 16 && employee.age <= 25;
      } else if (ageFilter === '26-35') {
        matchesAge = employee.age >= 26 && employee.age <= 35;
      } else if (ageFilter === '35+') {
        matchesAge = employee.age > 35;
      }
    }

    return matchesSearch && matchesAge;
  });

  return (
    <div className='container my-5'>
      <FilterComponent onSearchChange={handleSearch} onAgeFilterChange={handleAgeFilter} />
      <h2 className="text-center my-4 fw-bold text-dark">
        Welcome to the Tournament Table
      </h2>
      <div className="table-responsive shadow rounded-3">
        <Table striped bordered hover className="align-middle mb-0">
          <thead className="table-dark text-light text-center">
            <tr>
              <th>Serial No.</th>
              <th>Name</th>
              <th>Age</th>
              <th>Department</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee, index) => (
                <tr key={employee.id}>
                  <td>{index + 1}</td>
                  <td>{employee.name}</td>
                  <td>{employee.age}</td>
                  <td>{employee.department}</td>
                  <td>{employee.salary}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-3">No data available</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </div>
  )
}

export default TableComponent
