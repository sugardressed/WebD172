import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import CourseForm from "./components/CourseForm.jsx";
import CourseSummary from "./components/CourseSummary.jsx";
import CourseFilter from "./components/CourseFilter.jsx";
import CourseList from "./components/CourseList.jsx";
import CourseSearch from "./components/CourseSearch.jsx";
import Footer from "./components/Footer.jsx";
import './App.css'
import RegisterForm from "./components/register.jsx";
import LoginForm from "./components/login.jsx";
import LogoutButton from "./components/logout.jsx";


const API_URL="http://localhost:3000/api/courses";

async function fetchCourses(url, token, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    sessionStorage.removeItem("token");
    window.location.replace("/login");
  }

  return response;
}

function App() {
  const [courses, setCourses] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search,setSearch]=useState("");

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
    if (!token || path === "/register") {
      return;
    }

    async function loadCourses() {
      try {
        setIsLoading(true);
        setErrorMessage("");
        const response = await fetchCourses(API_URL, token);
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Could not load courses.");
        }
        const serverCourses = await response.json();
        setCourses(serverCourses);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }
     loadCourses();
  }, [token, path]);
//This method counts how may items in the URL exists
  useEffect(() => {
    document.title = `${courses.length} Courses`;
  }, [courses]);

async function addCourse(title, department,units) {
  try {
    setErrorMessage("");

    const response = await fetchCourses(API_URL, token, {
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        department: department,
        units: units
      })
    });

    if(!response.ok){
      const errorData = await response.json();
      throw new Error(errorData.message || "Could not create course.");
    }

    const newCourse = await response.json();
    const updatedCourses = [...courses, newCourse];

    setCourses(updatedCourses);
  } catch (error){
    setErrorMessage(error.message);
  }
  
}

  async function toggleCourse(id) {
    try{
      setErrorMessage("");
      const course=courses.find((course) =>{
        return course._id ===id;
      });
      if (!course){
        throw new Error ("Course not found in React State.");
      }
      const response=await fetchCourses(`${API_URL}/${id}`, token, {
      method: "PATCH",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        disabled: !course.disabled
      })
    });
    if(!response.ok){
      const errorData = await response.json();
      throw new Error(errorData.message || "Could not update course.");
    }
    const updatedCourse= await response.json();
    const updatedCourses= courses.map((course) =>{
      if (course._id ===id){
        return updatedCourse;
      }
      return course;
    });
    setCourses(updatedCourses);
  } catch (error){
    setErrorMessage(error.message);
  }
}


  async function deleteCourse(id) {
    try{
      setErrorMessage("");
      const response=await fetchCourses(`${API_URL}/${id}`, token, {
        method: "DELETE"
      });
      if(!response.ok){
        const errorData = await response.json();
        throw new Error(errorData.message || "Could not delete course.");
      }
const updatedCourses = courses.filter((course) =>{
  return course._id !==id;
});
setCourses(updatedCourses);
    } catch (error){
      setErrorMessage(error.message);
    }
 }
  const disabledCourses = courses.filter((course) => {
    return course.disabled;
  });

  const activeCourses = courses.filter((course) => {
    return !course.disabled;
  });

  const disabledCount = disabledCourses.length;
  const totalCount = courses.length;

  let displayedCourses = courses;

  if (filter === "active") {
    displayedCourses = activeCourses;
  }

  if (filter === "disabled") {
    displayedCourses = disabledCourses;
  }

  displayedCourses = displayedCourses.filter(function (course) {
    return course.title.toLowerCase().includes(search.toLowerCase());
  });

// Regisiter Page
async function addUser(name, email, password) {
  const response = await fetch("http://localhost:3000/api/register", {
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

if (path === "/register") {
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
        <p className="status-message">Loading courses...</p>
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
          <CourseSearch search={search} onSearchChange={setSearch} />
        </div>

        <details className="new-course-panel" open>
          <summary className="new-course-toggle">
            <span>New Course</span>
            <span className="pin-label" role="img" aria-label="Pin" title="Pin">📌</span>
            <span className="unpin-label" role="img" aria-label="Unpin" title="Unpin">📌</span>
          </summary>
          <CourseForm onAddCourse={addCourse} />
        </details>

        <div className="dashboard-results">
          <CourseSummary
            disabledCount={disabledCount}
            totalCount={totalCount}
          />

          <CourseFilter
            currentFilter={filter}
            onFilterChange={setFilter}
          />

          <CourseList
            courses={displayedCourses}
            onToggleCourse={toggleCourse}
            onDeleteCourse={deleteCourse}
          />
        </div>
      </div>
      <Footer />
    </main>
  );
}

export default App;
