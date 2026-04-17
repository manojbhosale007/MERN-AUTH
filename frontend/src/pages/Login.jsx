import React, { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { getData } from "../context/UserContext";
import Google from "../assets/googleLogo.png";

const Login = () => {
  const { setUser } = getData();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const res = await axios.post(
        "http://localhost:5000/user/login",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (res.data.success) {
        localStorage.setItem("accessToken", res.data.accessToken);

        localStorage.setItem("user", JSON.stringify(res.data.user));

        setUser(res.data.user);

        toast.success(res.data.message);

        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center text-success mb-2">
          Login into your account
        </h3>
        <p className="text-center text-muted mb-4">
          Start organizing your thoughts and ideas today
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="m@example.com"
              required
            />
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between">
              <label className="form-label">Password</label>
              <Link to="/forgot-password" className="small">
                Forgot password?
              </Link>
            </div>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 mb-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="me-2" size={18} />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={() =>
              window.open("http://localhost:5000/auth/google", "_self")
            }
          >
            <img src={Google} alt="google" width="20" />
            Login with Google
          </button>
        </form>

        {/* Signup */}
        <p className="text-center mt-3 mb-0">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-decoration-none">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
