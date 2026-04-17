import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Verify = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying...");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.post(
          `http://localhost:5000/user/verify`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (res.data.success) {
          setStatus("success");
          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } else {
          setStatus("invalid");
        }
      } catch (error) {
        console.log(error);
        setStatus("error");
      }
    };

    verifyEmail();
  }, [token, navigate]);

  return (
    <div className="container-fluid bg-light vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow p-4 text-center"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        {status === "Verifying..." && (
          <>
            <div
              className="spinner-border text-primary mb-3"
              role="status"
            ></div>
            <h5>Verifying your email...</h5>
          </>
        )}

        {status === "success" && (
          <div className="alert alert-success">
            ✅ Email Verified Successfully
          </div>
        )}

        {status === "invalid" && (
          <div className="alert alert-warning">❌ Invalid or Expired Token</div>
        )}

        {status === "error" && (
          <div className="alert alert-danger">
            ❌ Verification Failed. Please try again
          </div>
        )}
      </div>
    </div>
  );
};

export default Verify;
