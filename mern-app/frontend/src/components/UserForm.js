import React, { useState } from 'react';
import axios from 'axios';

const UserForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/users', {
                name,
                email,
            });
            console.log(response.data);
            setName('');
            setEmail('');
        } 
        catch (error) {
            console.error(error);
        }
    };
    
    return (
        <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
        type="text"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="email">Email:</label>
        <input
        type="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Add User</button>
        </form>
    );
};

export default UserForm;