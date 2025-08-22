import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import CompanyList from "./pages/CompanyList";
import NewCompany from "./pages/NewCompany";
import "./App.css";

function App() {
  // Load companies from localStorage (if available)
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem("companies");
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Google", email: "google@gmail.com", phone: "+1111111111", createdAt: "2021-01-01", empInfo: [] },
      { id: 2, name: "Microsoft", email: "microsoft@gmail.com", phone: "+2222222222", createdAt: "2022-05-10", empInfo: [] }
    ];
  });

  // Save to localStorage whenever companies change
  useEffect(() => {
    localStorage.setItem("companies", JSON.stringify(companies));
  }, [companies]);

  const addCompany = (companyData) => {
  const newId = companies.length > 0 
    ? Math.max(...companies.map(c => c.id)) + 1 
    : 1;

  const newCompany = {
    id: newId,   // 👈 sequential ID
    name: companyData.companyName,
    address: companyData.address,
    email: companyData.email,
    phone: companyData.phoneNumber,
    empInfo: companyData.empInfo
  };

  setCompanies([...companies, newCompany]);
};


  const updateCompany = (id, updatedCompany) => {
    setCompanies(
      companies.map((c) =>
        c.id === id ? { ...c, ...updatedCompany, name: updatedCompany.companyName } : c
      )
    );
  };

  const deleteCompany = (id) => {
    setCompanies(companies.filter(c => c.id !== id));
  };

  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1, padding: "20px", marginLeft: "220px" }}>
          <Routes>
            <Route path="/companies" element={<CompanyList companies={companies} onDelete={deleteCompany} />} />
            <Route path="/new-company" element={<NewCompany onSave={addCompany} />} />
            <Route path="/edit-company/:id" element={<NewCompany onSave={addCompany} onUpdate={updateCompany} companies={companies} />} />
            <Route path="/" element={<h2>Welcome! Choose an option from the menu.</h2>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
