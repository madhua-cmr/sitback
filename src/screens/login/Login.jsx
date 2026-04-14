import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../containers/auth-context/AuthContext';
import users from '../../assets/users.json';
import './login.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    setIsLoading(true);

    setTimeout(() => {
      const matchedUser = users.find(
        (u) =>
          u.username.toLowerCase() === formData.username.toLowerCase() &&
          u.password === formData.password
      );

      if (matchedUser) {
        login({ name: matchedUser.name, username: matchedUser.username });
        navigate('/categories/couches');
      } else {
        setError('Invalid username or password. Please try again.');
        setIsLoading(false);
      }
    }, 500);
  };

  return (
    <div className="login-page">
      <div className="login-page__spacer" />

      <div className="login-page__card">
        <div className="login-page__brand">
          <h1 className="login-page__brand-name">SITBACK</h1>
          <p className="login-page__brand-sub">FURNITURE</p>
        </div>

        <form className="login-page__form" onSubmit={handleSubmit} noValidate>
          <div className="login-page__field">
            <label className="login-page__label" htmlFor="loginUsername">
              Username
            </label>
            <input
              id="loginUsername"
              type="text"
              name="username"
              className="login-page__input"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
            />
          </div>

          <div className="login-page__field">
            <label className="login-page__label" htmlFor="loginPassword">
              Password
            </label>
            <input
              id="loginPassword"
              type="password"
              name="password"
              className="login-page__input"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
          </div>

          {error && <p className="login-page__error" role="alert">{error}</p>}

          <div className="login-page__form-footer">
            <button
              type="submit"
              className="login-page__submit-btn"
              id="loginSubmitBtn"
              disabled={isLoading}
            >
              {isLoading ? 'LOGGING IN...' : 'LOGIN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
