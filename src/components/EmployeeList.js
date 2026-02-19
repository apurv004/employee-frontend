import React, { useState } from "react";

function EmployeeList({ employees, onDelete, onEdit }) {

  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    email: "",
    position: "",
    salary: ""
  });

  const startEdit = (emp) => {
    setEditingId(emp._id);

    setEditData({
      name: emp.name,
      email: emp.email,
      position: emp.position,
      salary: emp.salary
    });
  };

  const handleUpdate = (id) => {
    onEdit(id, editData);
    setEditingId(null);
  };

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((emp) => (

        <div key={emp._id} className="employee-row">

          {editingId === emp._id ? (

            <>
              <input
                value={editData.name}
                onChange={(e) =>
                  setEditData({ ...editData, name: e.target.value })
                }
              />

              <input
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
              />

              <input
                value={editData.position}
                onChange={(e) =>
                  setEditData({ ...editData, position: e.target.value })
                }
              />

              <input
                value={editData.salary}
                onChange={(e) =>
                  setEditData({ ...editData, salary: e.target.value })
                }
              />

              <button className="btn-primary" onClick={() => handleUpdate(emp._id)}>
                Save
              </button>

            </>

          ) : (

            <>
              <div className="employee-info">
                <h3>{emp.name}</h3>
                <p>{emp.position}</p>
                <span>{emp.email}</span>
                <strong>₹ {emp.salary}</strong>
              </div>

              <div>
                <button
                  className="btn-primary"
                  onClick={() => startEdit(emp)}
                  style={{ marginRight: "8px" }}
                >
                  Edit
                </button>

                <button
                  className="btn-danger"
                  onClick={() => onDelete(emp._id)}
                >
                  Delete
                </button>
              </div>
            </>

          )}

        </div>
      ))}

    </div>
  );
}

export default EmployeeList;
