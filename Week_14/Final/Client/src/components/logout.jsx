function LogoutButton() {
  function handleLogout() {
    sessionStorage.removeItem("token");
    window.location.replace("/login");
  }

  return (
    <button className="logout-button" type="button" onClick={handleLogout}>
      Log out
    </button>
  );
}

export default LogoutButton;
