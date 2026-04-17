import React from "react";

const VerifyEmail = () => {
  return (
    <div className="container d-flex align-items-center justify-content-center vh-100 bg-light">
      <div
        className="card shadow text-center p-4"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <h4 className="text-success mb-3">✅ Check Your Email</h4>

        <p className="text-muted">
          We've sent you an email to verify your account. Please check your
          inbox and click the verification link.
        </p>
      </div>
    </div>
  );
};

export default VerifyEmail;
