import { useState, useRef } from "react";
import "../App.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [message, setMessage] = useState("");

  const emailRef = useRef(null);

  const validate = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");
    setMessage("");

    if (!email.trim()) {
      setEmailError("Email is required");
      emailRef.current.focus();
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email");
      emailRef.current.focus();
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      valid = false;
    }

    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (email === "admin@test.com" && password === "Admin@123") {
      setMessage("✅ Login Successful");
    } else {
      setMessage("❌ Invalid Email or Password");
    }
  };

  return (
    <main className="container">
      <form onSubmit={handleSubmit} aria-label="Login Form">
        <h1>🔐 Login</h1>

        <label htmlFor="email">Email</label>

        <input
          ref={emailRef}
          id="email"
          type="text"
          value={email}
          autoComplete="email"
          aria-describedby="email-error"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        {emailError && (
          <p id="email-error" role="alert">
            {emailError}
          </p>
        )}

        <label htmlFor="password">Password</label>

        <div className="password-box">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            autoComplete="current-password"
            aria-describedby="password-error"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />

          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {passwordError && (
          <p id="password-error" role="alert">
            {passwordError}
          </p>
        )}

        <div className="remember">
          <input id="remember" type="checkbox" />

          <label htmlFor="remember">Remember me</label>
        </div>

        <a href="/forgot-password">Forgot Password?</a>

        <button type="submit">Login</button>

        {message && <h3>{message}</h3>}
      </form>
    </main>
  );
};
export default LoginPage;
