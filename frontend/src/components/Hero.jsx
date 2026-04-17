import { ArrowRight, Zap } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { getData } from "../context/UserContext";

const Hero = () => {
  const { user } = getData();
  const navigate = useNavigate();

  return (
    <div className="container-fluid bg-light vh-100 d-flex align-items-center">
      <div className="container text-center">
        {user && <h2 className="fw-bold mb-3">Welcome {user.username}</h2>}

        <div className="mb-3">
          <span className="badge bg-success-subtle text-success border border-success">
            <Zap size={14} className="me-1" />
            New: AI-powered note organization
          </span>
        </div>

        <h1 className="display-5 fw-bold text-success">
          Your thoughts, organized and accessible
          <span className="text-dark"> everywhere</span>
        </h1>

        <p className="lead mx-auto mt-3" style={{ maxWidth: "700px" }}>
          Capture ideas, organize thoughts, and collaborate seamlessly. The
          modern note-taking app that grows with you and keeps your ideas secure
          in the cloud.
        </p>

        <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
          <button
            onClick={() => navigate("/create-todo")}
            className="btn btn-success btn-lg d-flex align-items-center"
          >
            Start Taking Notes
            <ArrowRight size={18} className="ms-2" />
          </button>

          <button className="btn btn-outline-success btn-lg">Watch Demo</button>
        </div>

        <p className="mt-4 text-success small">
          Free forever • No credit card required • 2 minutes setup
        </p>
      </div>
    </div>
  );
};

export default Hero;
