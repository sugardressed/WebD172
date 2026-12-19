import { useState } from "react";

function RegisterForm({ onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleUserChange(event) {
    setName(event.target.value);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
   
    if (!trimmedName|| !trimmedEmail|| !password) {setStatusMessage("Enter your name, email, and password.");
      return;
    }

    setStatusMessage("");
    setIsSubmitting(true);

    try{
        const message = await onAddUser(trimmedName, trimmedEmail, password);
        setStatusMessage(message);
        setName("");
        setEmail("");
        setPassword("");
  } catch (error){
    setStatusMessage(error.message);
  }finally{
    setIsSubmitting(false);
  }
}

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>New User</h2>

      <div className="employee-form-row">
        <div className="employee-form-field">
        <label htmlFor="userName">User Name</label>
        <input
          id="userName"
          type="text"
          value={name}
          onChange={handleUserChange}
          placeholder="Enter User Name"
          required
        />
        </div>

        <div className="employee-form-field">
          <label htmlFor="userEmail">Email</label>
          <input
            id="userEmail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter Email"
            required
          />
        </div>

        <div className="employee-form-field">
          <label htmlFor="userPassword">Password</label>
          <input
            id="userPassword"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="e.g. 3"
            required
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
  {isSubmitting ? "Registering…" : "Register"}
</button>
<a className="register-link" href={`${import.meta.env.BASE_URL}login`}>Back to Log In</a>
<p role="status">{statusMessage}</p>
      </div>
    </form>
  );
}

export default RegisterForm;
