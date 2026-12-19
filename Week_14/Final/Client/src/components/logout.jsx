function LogoutButton() {
  function handleLogout() {
    sessionStorage.removeItem("token");
    window.location.replace(`${import.meta.env.BASE_URL}login`);
  }

  return (
    <button className="logout-button" type="button" onClick={handleLogout}>
      Log Out
    </button>
  );
}

export default LogoutButton;
