import React, { createContext, useState, useContext } from 'react';

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Mark', age: 25, department: 'HR', salary: '$50,000' },
    { id: 2, name: 'Jacob', age: 24, department: 'IT', salary: '$60,000' },
    { id: 3, name: 'Thornton', age: 30, department: 'Marketing', salary: '$40,000' },
    { id: 4, name: 'Janny', age: 28, department: 'HR', salary: '$45,000' },
  ]);

  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: employees.length + 1 }]);
  };

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployees = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployees must be used within an EmployeeProvider');
  }
  return context;
};