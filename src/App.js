import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addUser } from './components/users/userSlice';

function App() {
  
  const users = useSelector((state) => state.users.users);
  
  const dispatch = useDispatch();

  const [userName, setUserName] = useState('');

  const handleAddUser = () => {
    if (userName.trim()) { 
      const newUser = {
        id: Date.now(), 
        name: userName,
      };
      dispatch(addUser(newUser)); 
      setUserName(''); 
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>User Management</h1>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter user name"
        />
        <button onClick={handleAddUser} style={{ marginLeft: '10px' }}>
          Add User
        </button>
      </div>
      
      <h2>User List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user) => (
          <li key={user.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;