import { Link, useNavigate } from "react-router-dom";
import "../../assets/styles/auth.css";

function LoginForm() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Later you can add Reqres API login here

    navigate("/explore");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="logo-section">
          <div className="logo-icon">🌎</div>

          <h1 className="logo-text">
            WanderLog
          </h1>

          <p className="subtitle">
            Login to your account
          </p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              className="form-control"
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        <hr />

        <p className="bottom-text">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="link-text"
          >
            Sign up here
          </Link>
        </p>

        <div className="demo-box">
          <h4>Demo Credentials:</h4>

          <p>
            Email: eve.holt@reqres.in
          </p>

          <p>
            Password: cityslicka
          </p>

          <p style={{ marginTop: "10px" }}>
            Or sign up with any valid email
          </p>
        </div>

      </div>
    </div>
  );
}

export default LoginForm;