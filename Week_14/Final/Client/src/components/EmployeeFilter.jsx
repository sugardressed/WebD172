function EmployeeFilter({ currentFilter, onFilterChange }) {
  function showAllEmployees() {
    onFilterChange("all");
  }

  function showActiveEmployees() {
    onFilterChange("active");
  }

  function showDisabledEmployees() {
    onFilterChange("disabled");
  }

  return (
    <div className="employee-filters" aria-label="Employee filters">
      <button
        type="button"
        className={currentFilter === "all" ? "active-filter" : ""}
        onClick={showAllEmployees}
      >
        All
      </button>

      <button
        type="button"
        className={currentFilter === "active" ? "active-filter" : ""}
        onClick={showActiveEmployees}
      >
        Available
      </button>

      <button
        type="button"
        className={currentFilter === "disabled" ? "active-filter" : ""}
        onClick={showDisabledEmployees}
      >
        Not Available
      </button>
    </div>
  );
}

export default EmployeeFilter;
