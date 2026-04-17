import { BookOpen, LogOut } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getData } from "../context/UserContext";
import axios from "axios";
import { toast } from "sonner";

const Navbar = () => {
  const { user, setUser } = getData();
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");

  const logoutHandler = async () => {
    try {
      await axios.post(
        "http://localhost:5000/user/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
    } catch (error) {
      console.log(error);
    } finally {
      setUser(null);
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      toast.success("Logged out successfully");
      navigate("/login");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
      <div className="container">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <BookOpen className="me-2 text-success" />
          <span className="fw-bold">
            <span className="text-success">Notes</span>App
          </span>
        </Link>

        <div className="d-flex align-items-center">
          <span className="me-3">Features</span>
          <span className="me-3">Pricing</span>
          <span className="me-3">About</span>

          {user ? (
            <button
              onClick={logoutHandler}
              className="btn btn-danger d-flex align-items-center"
            >
              <LogOut size={18} className="me-1" />
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-outline-success">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
