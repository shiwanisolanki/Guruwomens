// using useState show password and hide password in input tag
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const PasswordInput = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="input-group mb-3" style={{ maxWidth: "400px" }}>
      <input
        type={showPassword ? "text" : "password"}
        className="form-control"
        placeholder="Enter password"
      />
      <button
        className="btn btn-outline-secondary"
        type="button"
        
        onClick={togglePassword}
      >
        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
      </button>
    </div>
  );
};

export default PasswordInput;

