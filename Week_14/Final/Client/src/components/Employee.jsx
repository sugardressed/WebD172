function Employee({ employee, onToggleEmployee, onDeleteEmployee, isAdmin }) {
  function handleToggle() {
    onToggleEmployee(employee._id);
  }

  function handleDelete() {
    onDeleteEmployee(employee._id);
  }

  const employeeClassName = employee.disabled
    ? "employee disabled"
    : "employee";

  return (
    <li className={employeeClassName}>
      <label className="employee-content">
        {isAdmin && (
          <input
            type="checkbox"
            checked={employee.disabled}
            onChange={handleToggle}
          />
        )}

       <span className="employee-details">
  <span className="employee-title">{employee.name}</span>

  <span className="employee-meta">
    Department: {employee.department}
  </span>

  <span className="employee-meta">
    Position: {employee.position}
  </span>

  <span className="employee-meta">
    Salary: {employee.salary.toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    })}
  </span>

  <span className="employee-meta">
    Hire Date: {new Date(employee.hireDate).toLocaleDateString("en-US", {
      timeZone: "UTC"
    })}
  </span>
</span>
      </label>

      {isAdmin && (
        <button
          className="delete-button"
          type="button"
          onClick={handleDelete}
        >
          Delete
        </button>
      )}
    </li>
  );
}

export default Employee;
