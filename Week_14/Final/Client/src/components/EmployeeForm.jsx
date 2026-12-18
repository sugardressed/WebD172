import { useState } from "react";

function EmployeeForm({ onAddEmployee }) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");
  const [hireDate, setHireDate] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedDepartment = department.trim();
    const trimmedPosition = position.trim();

    if (trimmedName === "" || trimmedDepartment === "" ||
        trimmedPosition === "" || salary === "" ||
        !Number.isFinite(Number(salary)) || Number(salary) < 0 ||
        hireDate === "") {
      return;
    }

    onAddEmployee(trimmedName, trimmedDepartment, trimmedPosition, Number(salary), hireDate, false);
    setName("");
    setDepartment("");
    setPosition("");
    setSalary("");
    setHireDate("");
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="employee-form-row">
        <div className="employee-form-field">
          <label htmlFor="employeeName">Employee Name</label>
          <input
            id="employeeName"
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div className="employee-form-field">
          <label htmlFor="employeeDepartment">Department</label>
          <input
            id="employeeDepartment"
            type="text"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            placeholder="Enter a department"
            required
          />
        </div>

        <div className="employee-form-field">
          <label htmlFor="employeePosition">Position</label>
          <input
            id="employeePosition"
            type="text"
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            placeholder="Enter employee position"
            required
          />
        </div>

        <div className="employee-form-field">
          <label htmlFor="employeeSalary">Salary</label>
          <input
            id="employeeSalary"
            type="number"
            min="0"
            step="0.01"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            placeholder="Enter employee salary"
            required
          />
        </div>

        <div className="employee-form-field">
          <label htmlFor="employeeHireDate">Hire Date</label>
          <input
            id="employeeHireDate"
            type="date"
            value={hireDate}
            onChange={(event) => setHireDate(event.target.value)}
            required
          />
        </div>

        <button type="submit">Add Employee</button>
      </div>
    </form>
  );
}

export default EmployeeForm;
