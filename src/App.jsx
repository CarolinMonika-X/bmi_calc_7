import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    // Input validation
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please enter valid positive values for height and weight!");
      return;
    }

    // BMI Calculation formula
    const calculatedBMI = (weight / ((height / 100) ** 2)).toFixed(2);
    setBmi(calculatedBMI);

    // BMI Classification
    if (calculatedBMI < 18.5) {
      setStatus("Underweight");
    } else if (calculatedBMI >= 18.5 && calculatedBMI <= 24.9) {
      setStatus("Normal weight");
    } else if (calculatedBMI >= 25 && calculatedBMI <= 29.9) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  // Dynamic color styling
  const getStatusColor = () => {
    switch (status) {
      case "Underweight":
        return "text-primary";
      case "Normal weight":
        return "text-success";
      case "Overweight":
        return "text-warning";
      case "Obese":
        return "text-danger";
      default:
        return "";
    }
  };

  return (
    <div className="container mt-5 p-4 shadow rounded bg-light" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4 text-dark">BMI Calculator</h2>

      {/* Height Input */}
      <div className="mb-3">
        <label className="form-label fw-bold">Height (cm)</label>
        <input
          type="number"
          className="form-control"
          placeholder="Enter height in cm"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      {/* Weight Input */}
      <div className="mb-3">
        <label className="form-label fw-bold">Weight (kg)</label>
        <input
          type="number"
          className="form-control"
          placeholder="Enter weight in kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      {/* Calculate Button */}
      <button className="btn btn-primary w-100 fw-bold" onClick={calculateBMI}>
        Calculate BMI
      </button>

      {/* Display Results Conditionally */}
      {bmi && (
        <div className="text-center mt-4">
          <h4>Your BMI: <span className="text-dark">{bmi}</span></h4>
          <h5 className={getStatusColor()}>{status}</h5>
        </div>
      )}
    </div>
  );
}

export default App;
