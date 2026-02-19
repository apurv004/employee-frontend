import React, { useState } from "react";

function EmployeeForm({ onAdd }) {

  const [form, setForm] = useState({
    name:"",
    email:"",
    position:"",
    salary:""
  });

  const handleSubmit = () => {
    onAdd(form);
    setForm({name:"",email:"",position:"",salary:""});
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <input placeholder="Name"
        value={form.name}
        onChange={(e)=>setForm({...form,name:e.target.value})}/>

      <input placeholder="Email"
        value={form.email}
        onChange={(e)=>setForm({...form,email:e.target.value})}/>

      <input placeholder="Position"
        value={form.position}
        onChange={(e)=>setForm({...form,position:e.target.value})}/>

      <input placeholder="Salary"
        value={form.salary}
        onChange={(e)=>setForm({...form,salary:e.target.value})}/>

      <button onClick={handleSubmit}>Add Employee</button>
    </div>
  );
}

export default EmployeeForm;
