import { Link, useNavigate } from "react-router-dom";
import "../../assets/styles/auth.css";

function SignupForm() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Later you can add Reqres API register here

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
            Create your account
          </p>
        </div>

        <form onSubmit={handleSignup}>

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
              placeholder="Enter your password (min 6 characters)"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              className="form-control"
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
          >
            Sign Up
          </button>

        </form>

        <hr />

        <p className="bottom-text">
          Already have an account?{" "}
          <Link
            to="/"
            className="link-text"
          >
            Login here
          </Link>
        </p>

        <div className="demo-box">
          <h4>
            Demo Account (works for login)
          </h4>

          <p>
            Email: eve.holt@reqres.in
          </p>

          <p>
            Password: cityslicka
          </p>

          <p style={{ marginTop: "10px" }}>
            Or create a new account with any email
          </p>
        </div>

      </div>
    </div>
  );
}

export default SignupForm;