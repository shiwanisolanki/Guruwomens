import React, { useState } from 'react';

function EditUser() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Pakshal', age: 22 },
    { id: 2, name: 'patwa', age: 20 },
    { id: 3, name: 'paxal', age: 20 },
    { id: 4, name: 'yuji', age: 20 },
  ]);

  const [editUserId, setEditUserId] = useState(null);
  const [formData, setFormData] = useState({ name: '', age: '' });
  const [isCreating, setIsCreating] = useState(false);

  const handleEdit = (user) => {
    setEditUserId(user.id);
    setFormData({ name: user.name, age: user.age });
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleUpdate = () => {
    setUsers(users.map((u) =>
      u.id === editUserId ? { ...u, name: formData.name, age: formData.age } : u
    ));
    setEditUserId(null);
    setFormData({ name: '', age: '' });
  };

  const handleCreate = () => {
    if (!formData.name || !formData.age) return;
    const newUser = {
      id: users.length + 1,
      name: formData.name,
      age: Number(formData.age),
    };
    setUsers([...users, newUser]);
    setFormData({ name: '', age: '' });
    setIsCreating(false);
  };

  return (
    <div className="container my-5">
      <table className="table text-center">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>
                {editUserId === u.id ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                ) : (
                  u.name
                )}
              </td>
              <td>
                {editUserId === u.id ? (
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                ) : (
                  u.age
                )}
              </td>
              <td>
                {editUserId === u.id ? (
                  <button className="btn btn-sm btn-success me-2" onClick={handleUpdate}>Save</button>
                ) : (
                  <>
                    <button className="btn btn-sm btn-outline-dark me-2" onClick={() => handleEdit(u)}>EDIT</button>
                    <button className="btn btn-sm btn-outline-dark" onClick={() => handleDelete(u.id)}>DELETE</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-center mt-4">
        {!isCreating ? (
          <button className="btn btn-primary" onClick={() => setIsCreating(true)}>Create</button>
        ) : (
          <>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="form-control me-2"
              style={{ maxWidth: '200px' }}
            />
            <input
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="form-control me-2"
              style={{ maxWidth: '100px' }}
            />
            <button className="btn btn-success me-2" onClick={handleCreate}>Save</button>
            <button className="btn btn-secondary" onClick={() => {
              setIsCreating(false);
              setFormData({ name: '', age: '' });
            }}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}

export default EditUser;
