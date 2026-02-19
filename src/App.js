import React, { useEffect, useState } from "react";
import API from "./services/api";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {

  const [employees, setEmployees] = useState([]);


  const fetchEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  
  const addEmployee = async (data) => {
    await API.post("/employees", data);
    fetchEmployees();
  };

  
  const deleteEmployee = async (id) => {
    await API.delete(`/employees/${id}`);
    fetchEmployees();
  };

  
  const updateEmployee = async (id, data) => {
    await API.put(`/employees/${id}`, data);
    fetchEmployees();
  };

  return (
    <div className="container">
      <h1 className="title">Employee Management Dashboard</h1>

      <div className="card">
        <EmployeeForm onAdd={addEmployee} />
      </div>

      <div className="card">
        <EmployeeList
          employees={employees}
          onDelete={deleteEmployee}
          onEdit={updateEmployee}
        />
      </div>
    </div>
  );
}

export default App;
