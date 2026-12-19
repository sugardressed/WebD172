import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import EmployeeForm from "./components/EmployeeForm.jsx";
import EmployeeSummary from "./components/EmployeeSummary.jsx";
import EmployeeFilter from "./components/EmployeeFilter.jsx";
import EmployeeList from "./components/EmployeeList.jsx";
import EmployeeSearch from "./components/EmployeeSearch.jsx";
import Footer from "./components/Footer.jsx";
import './App.css'
import RegisterForm from "./components/register.jsx";
import LoginForm from "./components/login.jsx";
import LogoutButton from "./components/logout.jsx";
import { API_BASE_URL } from "./apiConfig.js";


const API_URL = `${API_BASE_URL}/api/employees`;
const REGISTER_PATH = `${import.meta.env.BASE_URL}register`;

async function fetchEmployees(url, token, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    sessionStorage.removeItem("token");
    window.location.replace(`${import.meta.env.BASE_URL}login`);
  }

  return response;
}

function App() {
  const [employees, setEmployees] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search,setSearch]=useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  //To validate token before displaying application
  const path = window.location.pathname;
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    function checkRestoredPage(event) {
      if (event.persisted && sessionStorage.getItem("token") !== token) {
        window.location.reload();
      }
    }

    window.addEventListener("pageshow", checkRestoredPage);
    return () => window.removeEventListener("pageshow", checkRestoredPage);
  }, [token]);

// This method catch the API_URL
  useEffect(() => {
    if (!token || path === REGISTER_PATH) {
      return;
    }

    async function loadEmployees() {
      try {
        setIsLoading(true);
        setErrorMessage("");
        setIsAdmin(false);

        const profileResponse = await fetchEmployees(
          `${API_BASE_URL}/api/profile`,
          token
        );

        if (!profileResponse.ok) {
          throw new Error("Could not load user profile.");
        }

        const profile = await profileResponse.json();
        setIsAdmin(profile.email === "admin@email.com");

        const response = await fetchEmployees(API_URL, token);
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Could not load employees.");
        }
        const serverEmployees = await response.json();
        setEmployees(serverEmployees);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }
     loadEmployees();
  }, [token, path]);
//This method counts how may items in the URL exists
  useEffect(() => {
    document.title = `${employees.length} Employees`;
  }, [employees.length]);

async function addEmployee(name, department, position, salary, hireDate, disabled) {
  try {
    setErrorMessage("");

    const response = await fetchEmployees(API_URL, token, {
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        department: department,
        position: position,
        salary: salary,
        hireDate: hireDate,
        disabled: disabled
      })
    });

    if(!response.ok){
      const errorData = await response.json();
      throw new Error(errorData.message || "Could not create employee.");
    }

    const newEmployee = await response.json();
    const updatedEmployees = [...employees, newEmployee];

    setEmployees(updatedEmployees);
  } catch (error){
    setErrorMessage(error.message);
  }
  
}

  async function toggleEmployee(id) {
    try{
      setErrorMessage("");
      const employee=employees.find((employee) =>{
        return employee._id ===id;
      });
      if (!employee){
        throw new Error ("Employee not found in React State.");
      }
      const response=await fetchEmployees(`${API_URL}/${id}`, token, {
      method: "PATCH",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        disabled: !employee.disabled
      })
    });
    if(!response.ok){
      const errorData = await response.json();
      throw new Error(errorData.message || "Could not update employee.");
    }
    const updatedEmployee= await response.json();
    const updatedEmployees= employees.map((employee) =>{
      if (employee._id ===id){
        return updatedEmployee;
      }
      return employee;
    });
    setEmployees(updatedEmployees);
  } catch (error){
    setErrorMessage(error.message);
  }
}


  async function deleteEmployee(id) {
    try{
      setErrorMessage("");
      const response=await fetchEmployees(`${API_URL}/${id}`, token, {
        method: "DELETE"
      });
      if(!response.ok){
        const errorData = await response.json();
        throw new Error(errorData.message || "Could not delete employee.");
      }
const updatedEmployees = employees.filter((employee) =>{
  return employee._id !==id;
});
setEmployees(updatedEmployees);
    } catch (error){
      setErrorMessage(error.message);
    }
 }
  const disabledEmployees = employees.filter((employee) => {
    return employee.disabled;
  });

  const activeEmployees = employees.filter((employee) => {
    return !employee.disabled;
  });

  const disabledCount = disabledEmployees.length;
  const totalCount = employees.length;

  let displayedEmployees = employees;

  if (filter === "active") {
    displayedEmployees = activeEmployees;
  }

  if (filter === "disabled") {
    displayedEmployees = disabledEmployees;
  }

  displayedEmployees = displayedEmployees.filter(function (employee) {
    return employee.name.toLowerCase().includes(search.toLowerCase());
  });

// Regisiter Page
async function addUser(name, email, password) {
  const response = await fetch(`${API_BASE_URL}/api/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not register user.");
  }

  return data.message;
}

if (path === REGISTER_PATH) {
  return (
    <main className="app">
      <Header />
      <RegisterForm onAddUser={addUser} />
      
      <Footer />
    </main>
  );
}
// Register Section Ends
// LogIn Page Start
if (!token) {
  return (
    <main className="app">
      <Header />
      <LoginForm />
      <Footer />
    </main>
  );
}
// Log in page ends

  if (isLoading) {
    return (
      <main className="app">
        <Header />
        <p className="status-message">Loading employees...</p>
      </main>
    );
  }

  if (errorMessage !== "") {
    return (
      <main className="app">
        <div className="dashboard-header">
          <Header />
          <LogoutButton />
        </div>
        <p className="error-message">{errorMessage}</p>
      </main>
    );
  }

  
  
  
  
  return (
    <main className="app dashboard">
      <div className="dashboard-header">
        <Header />
        <LogoutButton />
      </div>

      <div className="dashboard-layout">
        <div className="dashboard-search">
          <EmployeeSearch search={search} onSearchChange={setSearch} />
        </div>

        {isAdmin && (
          <details className="new-employee-panel" open>
            <summary className="new-employee-toggle">
              <span>New Employee</span>
              <span className="pin-label" role="img" aria-label="Pin" title="Pin">📌</span>
              <span className="unpin-label" role="img" aria-label="Unpin" title="Unpin">📌</span>
            </summary>
            <EmployeeForm onAddEmployee={addEmployee} />
          </details>
        )}

        <div className="dashboard-results">
          <EmployeeSummary
            disabledCount={disabledCount}
            totalCount={totalCount}
          />

          <EmployeeFilter
            currentFilter={filter}
            onFilterChange={setFilter}
          />

          <EmployeeList
            employees={displayedEmployees}
            onToggleEmployee={toggleEmployee}
            onDeleteEmployee={deleteEmployee}
            isAdmin={isAdmin}
          />
        </div>
      </div>
      <Footer />
    </main>
  );
}

export default App;
