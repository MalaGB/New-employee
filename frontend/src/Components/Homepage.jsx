import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaUserTie, FaUserPlus } from "react-icons/fa";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center min-vh-100 px-4 text-center"
      style={{
        backgroundColor: "#121212",
        color: "#f1f1f1",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* HERO SECTION */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-5"
      >
        <h1 className="fw-bold display-4">
          Welcome 
        </h1>
      
        <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
          <Button
            variant="warning"
            size="lg"
            className="rounded-pill px-4 shadow"
            onClick={() => navigate("/employees")}
          >
            <FaUserTie className="me-2" />
            View Employee List
          </Button>
          <Button
            variant="outline-light"
            size="lg"
            className="rounded-pill px-4 shadow-sm"
            onClick={() => navigate("/employees", { state: { scrollToAdd: true } })}
          >
            <FaUserPlus className="me-2" />
            Add New Employee
          </Button>
        </div>
      </motion.div>

      {/* FOOTER */}
      <div className="text-white-50 mt-5 small">
        &copy; {new Date().getFullYear()} Build your success
      </div>
    </div>
  );
}
