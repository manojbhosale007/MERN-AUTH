import axios from "axios";
import { CheckCircle, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const res = await axios.post(
        `http://localhost:5000/user/forgot-password`,
        {
          email,
        },
      );

      if (res.data.success) {
        navigate(`/verify-otp/${email}`);
        toast.success(res.data.message);
        setEmail("");
        setIsSubmitted(true);
      }
    } catch (error) {
      console.log(error);
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid bg-light vh-100 d-flex align-items-center justify-content-center">
      <div
        className="card shadow p-4"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <div className="text-center mb-3">
          <h3 className="text-success fw-bold">Reset Your Password</h3>
          <p className="text-muted">
            Enter your email to receive reset instructions
          </p>
        </div>

        <h5 className="text-center text-success mb-3">Forgot Password</h5>

        <p className="text-center text-muted">
          {isSubmitted
            ? "Check your email for reset instructions"
            : "Enter your email address to receive a password reset link"}
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        {isSubmitted ? (
          <div className="text-center py-4">
            <div className="mb-3">
              <CheckCircle size={40} className="text-success" />
            </div>

            <h5>Check your inbox</h5>
            <p className="text-muted">
              We've sent a reset link to <strong>{email}</strong>
            </p>

            <button
              className="btn btn-link text-success"
              onClick={() => setIsSubmitted(false)}
            >
              Try again
            </button>
          </div>
        ) : (
          <form onSubmit={handleForgotPassword}>
            {/* Email Input */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <button
              className="btn btn-success w-100 d-flex justify-content-center align-items-center"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Sending...
                </>
              ) : (
                "Send reset link"
              )}
            </button>
          </form>
        )}

        <div className="text-center mt-3">
          <p>
            Remember your password?{" "}
            <Link to="/login" className="text-success fw-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
