import { useEffect, useState } from "react";

export default function Accounts() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const API = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  function addUser() {
    if (!name || !email) return;

    const newUser = { id: users.length + 1, name, email };
    setUsers([...users, newUser]);
    setName("");
    setEmail("");
  }

  function deleteUser(id) {
    setUsers(users.filter((user) => user.id !== id));
  }

  return (
    <div className="accounts">
      <h2>Account Management</h2>

      <div className="form">
        <input
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Customer Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={addUser}>Add Account</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
