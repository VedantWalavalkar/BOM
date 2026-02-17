import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Loans from "./pages/Loan";
import Users from "./pages/Users";
import Report from "./pages/Report";
import LoanReport from "./pages/LoanReport";
import Upload from "./pages/Upload";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "30px" }}>
        <Routes>
          <Route path="/" element={<Loans />} />
          <Route path="/users" element={<Users />} />
          <Route path="/report" element={<Report />} />
          <Route path="/loan-report" element={<LoanReport />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
