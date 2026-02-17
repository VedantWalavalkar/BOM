import { useEffect, useState } from "react";

function Report() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/user/report")
      .then(res => res.json())
      .then(data => setUsers(data.data));
  }, []);

  return (
    <div>
      <h2>📊 Users Financial Report</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Loan</th>
            <th>Amount</th>
            <th>Tenure</th>
            <th>Compound</th>
            <th>Interest</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.loan_name}</td>
              <td>{user.amount}</td>
              <td>{user.tenure_years}</td>
              <td>{user.compound_amount}</td>
              <td>{user.interest}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Report;
