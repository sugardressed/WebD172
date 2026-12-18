function EmployeeSearch({ search, onSearchChange }) {
  return (
    <section className="employee-search">
      <label htmlFor="employee-search">Search Employees</label>
      <input
        id="employee-search"
        type="search"
        placeholder="Search by employee name"
        value={search}
        onChange={function (event) {
          onSearchChange(event.target.value);
        }}
      />
    </section>
  );
}

export default EmployeeSearch;