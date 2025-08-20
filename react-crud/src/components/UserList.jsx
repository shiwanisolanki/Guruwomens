import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function UserList() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Nick', username: 'ebb_n_flow' },
    { id: 2, name: 'Shane O.', username: 'too-tired' },
    { id: 3, name: 'Shawna', username: 'rootsrevival' },
    { id: 4, name: 'Sheena, W.P.', username: 'sheenaWp312' },
  ]);

  const [editUser, setEditUser] = useState(null);

  const handleEditClick = (user) => {
    setEditUser({ ...user });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editUser.name || !editUser.username) {
      toast.error("Both fields required");
      return;
    }

    const updatedUsers = users.map((u) =>
      u.id === editUser.id ? editUser : u
    );
    setUsers(updatedUsers);
    setEditUser(null);
    toast.success("User updated");
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success("User deleted");
  };

  const handleCancel = () => {
    setEditUser(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditUser({ ...editUser, [name]: value });
  };

  return (
    <>
      <ToastContainer />
      <div className="container py-5">
        <div className="row">
          <div className="col-md-5">
            {editUser && (
              <div>
                <h4>Edit User</h4>
                <form onSubmit={handleUpdate}>
                  <div className="mb-3">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={editUser.name}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                  <div className="mb-3">
                    <label>Username</label>
                    <input
                      type="text"
                      name="username"
                      value={editUser.username}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                  <button type="submit" className="btn btn-success me-2">
                    Update User
                  </button>
                  <button
                    type="button"
                    className="btn btn-warning"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="col-md-7">
            <h4>View Users</h4>
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEditClick(user)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center">No users found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserList;
