
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Loader from '../components/Loader';
import './Auth.css';

function Register() {
  const { register, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return <Loader message="Loading..." fullPage />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = {};

    if (form.name.trim().length < 2 || form.name.trim().length > 50) {
      validationErrors.name = 'Name must contain 2 to 50 characters.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      validationErrors.email = 'Enter a valid email address.';
    }

    if (form.password.length < 8) {
      validationErrors.password = 'Password must contain at least 8 characters.';
    }

    if (form.confirmPassword !== form.password) {
      validationErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password
      });

      navigate('/dashboard', { replace: true });
    } catch (error) {
      const responseErrors = error.response?.data?.errors || [];
      const fieldErrors = {};

      responseErrors.forEach((item) => {
        if (item.field) {
          fieldErrors[item.field] = item.message;
        }
      });

      setErrors((current) => ({ ...current, ...fieldErrors }));

      setServerError(
        error.response?.data?.message || 'Unable to create your account.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-brand">
          <span className="brand-mark">T</span>
          <span>TaskBoard</span>
        </Link>

        <div className="auth-heading">
          <h1>Create your account</h1>
          <p>Get started with a more organized workspace.</p>
        </div>

        {serverError && (
          <div className="auth-alert" role="alert">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Full name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            autoComplete="name"
            error={errors.name}
            required
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            error={errors.password}
            required
          />

          <Input
            label="Confirm password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            required
          />

          <Button type="submit" loading={submitting} className="auth-submit">
            Create account
          </Button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}

export default Register;
