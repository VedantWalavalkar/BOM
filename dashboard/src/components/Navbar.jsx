import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{
            padding: "15px",
            background: "#007bff",
            display: "flex",
            gap: "20px"
        }}>
            <Link to="/" style={{ color: "white", textDecoration: "none" }}>
                Loans
            </Link>
            <Link to="/users" style={{ color: "white", textDecoration: "none" }}>
                Users
            </Link>
            <Link to="/report" style={{ color: "white", textDecoration: "none" }}>
                Report
            </Link>
            <Link to="/loan-report" style={{ color: "white", textDecoration: "none" }}>
                Loan Report
            </Link>
            <Link to="/upload" style={{ color: "white", textDecoration: "none" }}>
                Upload
            </Link>
        </nav>
    );
}

export default Navbar;