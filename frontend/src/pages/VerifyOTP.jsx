import axios from "axios";
import { CheckCircle, Loader2, RotateCcw } from "lucide-react";
import React, { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const VerifyOTP = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef([]);
  const { email } = useParams();
  const navigate = useNavigate();

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      setError("Please enter all 6 digits");
      return;
    }

    try {
      setIsLoading(true);

      const res = await axios.post(
        `http://localhost:5000/user/verify-otp/${email}`,
        { otp: finalOtp },
      );

      setSuccessMessage(res.data.message);
      setIsVerified(true);

      setTimeout(() => {
        navigate(`/change-password/${email}`);
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const clearOtp = () => {
    setOtp(["", "", "", "", "", ""]);
    setError("");
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="container-fluid bg-light vh-100 d-flex align-items-center justify-content-center">
      <div
        className="card shadow p-4"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <div className="text-center mb-3">
          <h4 className="text-success fw-bold">Verify your email</h4>
          <p className="text-muted">We've sent a 6-digit code to your email</p>
        </div>

        <h5 className="text-center text-success mb-2">
          Enter verification code
        </h5>

        <p className="text-center text-muted mb-3">
          {isVerified
            ? "Code verified successfully! Redirecting..."
            : "Enter the 6-digit code"}
        </p>

        {error && <div className="alert alert-danger text-center">{error}</div>}

        {successMessage && (
          <div className="alert alert-success text-center">
            {successMessage}
          </div>
        )}

        {isVerified ? (
          <div className="text-center py-3">
            <CheckCircle size={40} className="text-success mb-3" />
            <h5>Verification successful</h5>
            <p className="text-muted">Redirecting to reset password...</p>

            <div className="d-flex justify-content-center align-items-center mt-2">
              <div className="spinner-border spinner-border-sm me-2"></div>
              <span className="small text-muted">Redirecting...</span>
            </div>
          </div>
        ) : (
          <>
            <div className="d-flex justify-content-between mb-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  className="form-control text-center fw-bold"
                  style={{ width: "45px", height: "45px" }}
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  ref={(el) => (inputRefs.current[index] = el)}
                />
              ))}
            </div>

            <div className="d-grid gap-2">
              <button
                onClick={handleVerify}
                disabled={isLoading || otp.some((d) => d === "")}
                className="btn btn-success d-flex justify-content-center align-items-center"
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Verifying...
                  </>
                ) : (
                  "Verify Code"
                )}
              </button>

              <button
                onClick={clearOtp}
                disabled={isLoading || isVerified}
                className="btn btn-outline-secondary d-flex justify-content-center align-items-center"
              >
                <RotateCcw size={16} className="me-2" />
                Clear
              </button>
            </div>
          </>
        )}

        <div className="text-center mt-3">
          <p className="small text-muted">
            Wrong email?{" "}
            <Link to="/forgot-password" className="text-success fw-semibold">
              Go back
            </Link>
          </p>
        </div>

        <div className="text-center mt-2">
          <small className="text-muted">
            For testing: <strong>123456</strong>
          </small>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
