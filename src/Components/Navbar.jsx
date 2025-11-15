import { Link } from "react-router-dom";

export default function Navbar({ currentUser, onLogout }) {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4 items-center">
      <Link to="/home">Home</Link>
      <Link to="/user-detail">User Detail</Link>
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup</Link>
      {currentUser && (
        <>
          <span className="ml-auto">Logged in as {currentUser}</span>
          <button
            className="bg-red-500 px-3 py-1 rounded ml-2"
            onClick={onLogout}
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
}
