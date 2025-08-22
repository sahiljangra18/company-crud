import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function NewCompany({ onSave, onUpdate, companies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const editing = Boolean(id);
  const companyToEdit = editing ? companies.find(c => c.id === parseInt(id)) : null;

  const [companyName, setCompanyName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [employees, setEmployees] = useState([]);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Pre-fill if editing
  useEffect(() => {
    if (editing && companyToEdit) {
      setCompanyName(companyToEdit.name);
      setAddress(companyToEdit.address || "");
      setEmail(companyToEdit.email);
      setPhoneNumber(companyToEdit.phone);
      setEmployees(companyToEdit.empInfo || []);
    } else {
      setEmployees([{
        empName: "",
        designation: "",
        joinDate: "",
        email: "",
        phoneNumber: "",
        skillInfo: [{ skillName: "", skillRating: "" }],
        educationInfo: [{ instituteName: "", courseName: "", completedYear: "" }]
      }]);
    }
  }, [editing, companyToEdit]);

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!companyName) newErrors.companyName = "Company Name is required";
    else if (companyName.length > 50) newErrors.companyName = "Max 50 characters";

    if (!email) newErrors.email = "Email is required";
    else if (email.length > 100) newErrors.email = "Max 100 characters";

    if (!phoneNumber) newErrors.phoneNumber = "Phone Number is required";
    else if (phoneNumber.length > 15) newErrors.phoneNumber = "Max 15 digits";

    employees.forEach((emp, index) => {
      if (!emp.empName) newErrors[`empName-${index}`] = "Employee Name required";
      else if (emp.empName.length > 25) newErrors[`empName-${index}`] = "Max 25 characters";

      if (!emp.designation) newErrors[`designation-${index}`] = "Select designation";

      if (!emp.joinDate) newErrors[`joinDate-${index}`] = "Join Date required";

      if (!emp.email) newErrors[`empEmail-${index}`] = "Employee Email required";
      else if (emp.email.length > 100) newErrors[`empEmail-${index}`] = "Max 100 characters";

      if (!emp.phoneNumber) newErrors[`empPhone-${index}`] = "Employee Phone required";
      else if (emp.phoneNumber.length > 15) newErrors[`empPhone-${index}`] = "Max 15 digits";

      emp.skillInfo.forEach((skill, sIndex) => {
        if (!skill.skillName) newErrors[`skillName-${index}-${sIndex}`] = "Skill required";
        if (!skill.skillRating) newErrors[`skillRating-${index}-${sIndex}`] = "Rating required";
        else if (skill.skillRating < 1 || skill.skillRating > 5)
          newErrors[`skillRating-${index}-${sIndex}`] = "Rating must be 1–5";
      });

      emp.educationInfo.forEach((edu, eIndex) => {
        if (!edu.instituteName) newErrors[`institute-${index}-${eIndex}`] = "Institute required";
        else if (edu.instituteName.length > 50) newErrors[`institute-${index}-${eIndex}`] = "Max 50 characters";

        if (!edu.courseName) newErrors[`course-${index}-${eIndex}`] = "Course required";
        else if (edu.courseName.length > 25) newErrors[`course-${index}-${eIndex}`] = "Max 25 characters";

        if (!edu.completedYear) newErrors[`year-${index}-${eIndex}`] = "Completed Year required";
      });
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handlers
  const handleEmployeeChange = (index, field, value) => {
    const updated = [...employees];
    updated[index][field] = value;
    setEmployees(updated);
  };

  const handleSkillChange = (empIndex, skillIndex, field, value) => {
    const updated = [...employees];
    updated[empIndex].skillInfo[skillIndex][field] = value;
    setEmployees(updated);
  };

  const handleEducationChange = (empIndex, eduIndex, field, value) => {
    const updated = [...employees];
    updated[empIndex].educationInfo[eduIndex][field] = value;
    setEmployees(updated);
  };

  const addEmployee = () => {
    setEmployees([...employees, {
      empName: "",
      designation: "",
      joinDate: "",
      email: "",
      phoneNumber: "",
      skillInfo: [{ skillName: "", skillRating: "" }],
      educationInfo: [{ instituteName: "", courseName: "", completedYear: "" }]
    }]);
  };

  const addSkill = (empIndex) => {
    const updated = [...employees];
    updated[empIndex].skillInfo.push({ skillName: "", skillRating: "" });
    setEmployees(updated);
  };

  const addEducation = (empIndex) => {
    const updated = [...employees];
    updated[empIndex].educationInfo.push({ instituteName: "", courseName: "", completedYear: "" });
    setEmployees(updated);
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg("");

    if (validate()) {
      const formData = { companyName, address, email, phoneNumber, empInfo: employees };

      if (editing) {
        onUpdate(companyToEdit.id, formData);
        setSuccessMsg("Company updated successfully.");
      } else {
        onSave(formData);
        setSuccessMsg("Company details saved successfully.");
      }

      setTimeout(() => navigate("/companies"), 1200);
    }
  };

  return (
    <div>
      <h2>{editing ? "Edit Company" : "New Company"}</h2>
      <form onSubmit={handleSubmit}>
        {/* Company Info */}
        <div>
          <label>Company Name *</label>
          <input type="text" maxLength={50} value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
          {errors.companyName && <p style={{ color: "red" }}>{errors.companyName}</p>}
        </div>

        <div>
          <label>Company Address</label>
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>

        <div>
          <label>Email *</label>
          <input type="email" maxLength={100} value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        <div>
          <label>Phone Number *</label>
          <input type="text" maxLength={15} value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
          {errors.phoneNumber && <p style={{ color: "red" }}>{errors.phoneNumber}</p>}
        </div>

        <hr />
        <h3>Employees</h3>
        {employees.map((emp, index) => (
          <div key={index} className="employee-card">
            <label>Employee Name *</label>
            <input type="text" maxLength={25} value={emp.empName}
              onChange={(e) => handleEmployeeChange(index, "empName", e.target.value)} />
            {errors[`empName-${index}`] && <p style={{ color: "red" }}>{errors[`empName-${index}`]}</p>}

            <label>Designation *</label>
            <select value={emp.designation} onChange={(e) => handleEmployeeChange(index, "designation", e.target.value)}>
              <option value="">--Select--</option>
              <option value="Developer">Developer</option>
              <option value="Manager">Manager</option>
              <option value="System Admin">System Admin</option>
              <option value="Team Lead">Team Lead</option>
              <option value="PM">PM</option>
            </select>
            {errors[`designation-${index}`] && <p style={{ color: "red" }}>{errors[`designation-${index}`]}</p>}

            <label>Join Date *</label>
            <input type="date" value={emp.joinDate}
              onChange={(e) => handleEmployeeChange(index, "joinDate", e.target.value)}
              max={new Date().toISOString().split("T")[0]} />
            {errors[`joinDate-${index}`] && <p style={{ color: "red" }}>{errors[`joinDate-${index}`]}</p>}

            <label>Email *</label>
            <input type="email" maxLength={100} value={emp.email}
              onChange={(e) => handleEmployeeChange(index, "email", e.target.value)} />
            {errors[`empEmail-${index}`] && <p style={{ color: "red" }}>{errors[`empEmail-${index}`]}</p>}

            <label>Phone Number *</label>
            <input type="text" maxLength={15} value={emp.phoneNumber}
              onChange={(e) => handleEmployeeChange(index, "phoneNumber", e.target.value)} />
            {errors[`empPhone-${index}`] && <p style={{ color: "red" }}>{errors[`empPhone-${index}`]}</p>}

            {/* Skills */}
            <h4>Skills</h4>
            {emp.skillInfo.map((skill, sIndex) => (
              <div key={sIndex} className="skill-block">
                <label>Skill *</label>
                <select value={skill.skillName}
                  onChange={(e) => handleSkillChange(index, sIndex, "skillName", e.target.value)}>
                  <option value="">--Select Skill--</option>
                  <option value="Java">Java</option>
                  <option value="Angular">Angular</option>
                  <option value="CSS">CSS</option>
                  <option value="HTML">HTML</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="UI">UI</option>
                  <option value="SQL">SQL</option>
                  <option value="React">React</option>
                  <option value="PHP">PHP</option>
                  <option value="GIT">GIT</option>
                  <option value="AWS">AWS</option>
                  <option value="Python">Python</option>
                  <option value="Django">Django</option>
                  <option value="C">C</option>
                  <option value="C++">C++</option>
                  <option value="C#">C#</option>
                  <option value="Unity">Unity</option>
                  <option value="R">R</option>
                  <option value="AI">AI</option>
                  <option value="NLP">NLP</option>
                  <option value="Photoshop">Photoshop</option>
                  <option value="Node.js">Node.js</option>
                </select>
                {errors[`skillName-${index}-${sIndex}`] && <p style={{ color: "red" }}>{errors[`skillName-${index}-${sIndex}`]}</p>}

                <label>Skill Rating (1–5) *</label>
                <input type="number" min="1" max="5" value={skill.skillRating}
                  onChange={(e) => handleSkillChange(index, sIndex, "skillRating", e.target.value)} />
                {errors[`skillRating-${index}-${sIndex}`] && <p style={{ color: "red" }}>{errors[`skillRating-${index}-${sIndex}`]}</p>}
              </div>
            ))}
            <button type="button" onClick={() => addSkill(index)}>+ Add Skill</button>

            {/* Education */}
            <h4>Education</h4>
            {emp.educationInfo.map((edu, eIndex) => (
              <div key={eIndex} className="edu-block">
                <label>Institute Name *</label>
                <input type="text" maxLength={50} value={edu.instituteName}
                  onChange={(e) => handleEducationChange(index, eIndex, "instituteName", e.target.value)} />
                {errors[`institute-${index}-${eIndex}`] && <p style={{ color: "red" }}>{errors[`institute-${index}-${eIndex}`]}</p>}

                <label>Course Name *</label>
                <input type="text" maxLength={25} value={edu.courseName}
                  onChange={(e) => handleEducationChange(index, eIndex, "courseName", e.target.value)} />
                {errors[`course-${index}-${eIndex}`] && <p style={{ color: "red" }}>{errors[`course-${index}-${eIndex}`]}</p>}

                <label>Completed Year *</label>
                <input type="month" value={edu.completedYear}
                  onChange={(e) => handleEducationChange(index, eIndex, "completedYear", e.target.value)} />
                {errors[`year-${index}-${eIndex}`] && <p style={{ color: "red" }}>{errors[`year-${index}-${eIndex}`]}</p>}
              </div>
            ))}
            <button type="button" onClick={() => addEducation(index)}>+ Add Education</button>
          </div>
        ))}

        <button type="button" onClick={addEmployee}>+ Add Another Employee</button>
        <br /><br />

        <button type="submit">{editing ? "Update Company" : "Save Company"}</button>
      </form>

      {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
    </div>
  );
}
