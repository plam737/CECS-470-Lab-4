import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/users';

function App() {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userId, setUserId] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    // 1. Add User
    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await axios.post(API_BASE, { name, email });
            setName('');
            setEmail('');
            handleDisplayAll();
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding user');
        }
    };

    // 2. Display All Records
    const handleDisplayAll = async () => {
        try {
            const res = await axios.get(API_BASE);
            setUsers(res.data);
        } catch (err) {
            alert(err.response?.data?.message || err.message);
        }
    };

    // 3. Read Single User Record (by ID)
    const handleReadOne = async () => {
        if (!userId) return alert('Enter or select a User ID first');
        try {
            const res = await axios.get(`${API_BASE}/${userId}`);
            setSelectedUser(res.data);
            setName(res.data.name);
            setEmail(res.data.email);
        } catch (err) {
            alert('User not found');
        }
    };

    // 4. Update User
    const handleUpdate = async () => {
        if (!userId) return alert('Enter or select a User ID to update');
        try {
            await axios.put(`${API_BASE}/${userId}`, { name, email });
            handleDisplayAll();
        } catch (err) {
            alert(err.response?.data?.message || 'Error updating user');
        }
    };

    // 5. Delete User
    const handleDelete = async (idToDelete = userId) => {
        if (!idToDelete) return alert('Enter or select a User ID to delete');
        try {
            await axios.delete(`${API_BASE}/${idToDelete}`);
            if (idToDelete === userId) {
                setUserId('');
                setName('');
                setEmail('');
                setSelectedUser(null);
            }
            handleDisplayAll();
        } catch (err) {
            alert('Error deleting user');
        }
    };

    // Populate inputs when selecting a user row
    const selectRow = (user) => {
        setUserId(user._id);
        setName(user.name);
        setEmail(user.email);
        setSelectedUser(user);
    };

    return (
        <div className="container">
            <div className="heading">
                <h1>USER MANAGEMENT</h1>
            </div>

            <form className="form" onSubmit={handleAdd}>
                <input
                    type="text"
                    placeholder="User ID (auto-filled when selecting, or paste ID)"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <div className="button-group">
                    <button type="submit">ADD</button>
                    <button type="button" onClick={handleReadOne}>READ</button>
                    <button type="button" onClick={handleUpdate}>UPDATE</button>
                    <button type="button" onClick={() => handleDelete()}>DELETE</button>
                    <button type="button" onClick={handleDisplayAll}>DISPLAY ALL</button>
                </div>
            </form>

            {selectedUser && (
                <div className="user-card">
                    <div className="user-info">
                        <strong>Single Record: {selectedUser.name}</strong>
                        <span>{selectedUser.email}</span>
                        <small>ID: {selectedUser._id}</small>
                    </div>
                </div>
            )}

            <div className="user-list">
                {users.map((u) => (
                    <div className="user-card" key={u._id}>
                        <div className="user-info">
                            <strong>{u.name}</strong>
                            <span>{u.email}</span>
                            <small>{u._id}</small>
                        </div>
                        <div className="user-actions">
                            <button type="button" onClick={() => selectRow(u)}>Select</button>
                            <button
                                type="button"
                                className="delete-btn"
                                onClick={() => handleDelete(u._id)}
                            >
                                X
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;