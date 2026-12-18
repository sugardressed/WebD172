function EmployeeSummary({ disabledCount, totalCount }) {
  return (
    <p className="employee-summary">
      {disabledCount} of {totalCount} employee(s) not available
    </p>
  );
}

export default EmployeeSummary;
