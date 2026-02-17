function LoanTable({ loans }) {
  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Interest Rate</th>
        </tr>
      </thead>
      <tbody>
        {loans.map(loan => (
          <tr key={loan.id}>
            <td>{loan.id}</td>
            <td>{loan.loan_name}</td>
            <td>{loan.rate_of_interest}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LoanTable;
