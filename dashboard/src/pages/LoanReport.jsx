import { useEffect, useState } from "react";

function LoanReport() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/loan/loan-report")
      .then(res => res.json())
      .then(data => setReport(data.data));
  }, []);

  return (
    <div>
      <h2>🏦 Loan Type Financial Report</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Loan Type</th>
            <th>Total Users</th>
            <th>Total Compound</th>
            <th>Total Interest</th>
          </tr>
        </thead>
        <tbody>
          {report.map((loan, index) => (
            <tr key={index}>
              <td>{loan.loan_name}</td>
              <td>{loan.total_users}</td>
              <td>{Number(loan.total_compound).toLocaleString()}</td>
              <td>{Number(loan.total_interest).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LoanReport;
