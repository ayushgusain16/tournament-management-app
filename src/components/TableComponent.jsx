import React from 'react'
import { useState } from 'react';
import Table from 'react-bootstrap/Table';
import 'bootstrap/dist/css/bootstrap.min.css';

const TableComponent = () => {

  const Employees = [
    { id: 1, name: 'Mark', age: 25, department: 'HR', salary: '$50,000' },
    { id: 2, name: 'Jacob', age: 24, department: 'IT', salary: '$60,000' },
    { id: 3, name: 'Thornton', age: 30, department: 'Marketing', salary: '$40,000' },
    { id: 4, name: 'Janny', age: 28, department: 'HR', salary: '$45,000' },
  ];

  const [data, setData] = useState(Employees);

  return (
    <div className='container my-5'>
      <h2 className="text-center mb-4 fw-bold text-dark">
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
            {data.map((employee, index) => (
              <tr key={employee.id}>
                <td>{index + 1}</td>
                <td>{employee.name}</td>
                <td>{employee.age}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  )
}

export default TableComponent
