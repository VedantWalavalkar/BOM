import { useEffect, useState } from "react";
import UserTable from "../components/UserTable";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/user/")
      .then(res => res.json())
      .then(data => setUsers(data.data));
  }, []);

  return (
    <>
      <h2>Users</h2>
      <UserTable users={users} />
    </>
  );
}

export default Users;
