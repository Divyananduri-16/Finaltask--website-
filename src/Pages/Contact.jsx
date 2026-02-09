import { useEffect, useState } from "react";


export default function Contact() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="contact">
      <h2>Customer Support</h2>

      <div className="cards">
        {users.map((user) => (
          <div className="card" key={user.id}>
            <h4>{user.name}</h4>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
