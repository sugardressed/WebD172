import Employee from "./Employee.jsx";

function EmployeeList({ employees, onToggleEmployee, onDeleteEmployee, isAdmin }) {
  if (employees.length === 0) {
    return (
      <section className="employee-list">
        <p className="empty-message">No employees available.</p>
      </section>
    );
  }

  return (
    <section className="employee-list">
      <h2>List of Employees</h2>

      <ul>
        {employees.map((employee) => (
          <Employee
            key={employee._id}
            employee={employee}
            onToggleEmployee={onToggleEmployee}
            onDeleteEmployee={onDeleteEmployee}
            isAdmin={isAdmin}
          />
        ))}
      </ul>
    </section>
  );
}

export default EmployeeList;
