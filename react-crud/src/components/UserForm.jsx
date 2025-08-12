import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function UserForm() {
  const [data, setData] = useState([
    { id: 1, title: 'deletus aut autem' },
    { id: 2, title: 'Lorem ipsum dolor, sit amet consectetur.' },
    { id: 3, title: 'Lorem ipsum dolor sit ame.' },
    { id: 4, title: 'Lorem ipsum dolor sit amet.' },
    { id: 5, title: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
    { id: 6, title: 'Lorem ipsum dolor sit amet adipisicing elit.' },
    { id: 7, title: 'Lorem ipsum dolor sit adipisicing elit.' },
  ]);

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
    const [newTitle, setNewTitle] = useState('');

  const handleDelete = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this task?");
  if (confirmDelete) {
    const filtered = data.filter(item => item.id !== id);
    setData(filtered);
    toast.success("Deleted successfully!");
  } else {
    toast.info("Deletion cancelled.");
  }
};


  const handleEditClick = (item) => {
    setEditId(item.id);
    setEditTitle(item.title);
  };

  const handleUpdate = () => {
    const updated = data.map(item =>
      item.id === editId ? { ...item, title: editTitle } : item
    );
    setData(updated);
    setEditId(null);
    setEditTitle('');
    toast.success("Updated successfully!");
  };
 const handleAddTask = () => {
    if (newTitle.trim() === '') {
      toast.error("Title cannot be empty.")
      ;
      return;
    }

    const newTask = {
      id: data.length ? Math.max(...data.map(item => item.id)) + 1 : 1,
      title: newTitle,
    };

    setData([...data, newTask]);
    setNewTitle('');
    toast.success("Task added successfully!");
  };
  return (
    <>
      <ToastContainer />
      <div className="container py-5">
         <h3 className="mb-4">Task Manager</h3>

        <div className="mb-3 d-flex gap-2">
          <input
            type="text"
            placeholder="Enter task title"
            className="form-control w-50"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button className="btn btn-success" onClick={handleAddTask}>
            Create Task
          </button>
        </div>
        <div className="row">
          <div className="col-9">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>
                      {editId === item.id ? (
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="form-control"
                        />
                      ) : (
                        item.title
                      )}
                    </td>
                    <td>
                      {editId === item.id ? (
                        <button className="btn btn-success btn-sm me-2" onClick={handleUpdate}>
                          Save
                        </button>
                      ) : (
                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() => handleEditClick(item)}
                        >
                          Update
                        </button>
                      )}
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserForm;
