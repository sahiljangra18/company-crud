import { Link } from "react-router-dom";
import "./CompanyList.css";

export default function CompanyList({ companies, onDelete }) {
  return (
    <div>
      <h2>Company List</h2>
      {companies.length === 0 ? (
        <p>No companies found. Add one from "➕ New Company".</p>
      ) : (
        <table className="company-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Company Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company.id}>
                <td>{company.id}</td>
                <td>{company.name}</td>
                <td>{company.email}</td>
                <td>{company.phone}</td>
                <td>
                  <Link to={`/edit-company/${company.id}`}>
                    <button className="btn-edit">✏️ Edit</button>
                  </Link>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(company.id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
