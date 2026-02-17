import { useEffect, useState } from "react";
import LoanTable from "../components/LoanTable";

function Loans() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/loan/")
      .then(res => res.json())
      .then(data => setLoans(data.data));
  }, []);

  return (
    <>
      <h2>Loans</h2>
      <LoanTable loans={loans} />
    </>
  );
}

export default Loans;