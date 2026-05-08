import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import { authService } from '../services/authService';

import { alerts } from '../utils/alerts';

import '../styles/pages/login.css';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const getPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) return { level: 'weak', color: '#ef4444', text: 'Muy débil', width: '25%' };
    if (score <= 4) return { level: 'medium', color: '#f59e0b', text: 'Media', width: '60%' };
    return { level: 'strong', color: '#22c55e', text: 'Fuerte', width: '100%' };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      if (!form.name.trim()) {
        alerts.error('Ingresa tu nombre completo');
        return;
      }

      if (form.password !== form.confirmPassword) {
        alerts.error('Las contraseñas no coinciden');
        return;
      }

      if (form.password.length < 6) {
        alerts.error('La contraseña debe tener al menos 6 caracteres');
        return;
      }

      const response = authService.register(
        form.name,
        form.email,
        form.password
      );

      if (response.success) {
        login(response.user);
        alerts.success('Cuenta creada exitosamente');
        navigate('/dashboard');
      } else {
        alerts.error(response.message);
      }
    } else {
      const response = authService.login(
        form.email,
        form.password
      );

      if (response.success) {
        login(response.user);
        alerts.success('Bienvenido al sistema');
        navigate('/dashboard');
      } else {
        alerts.error(response.message);
      }
    }
  };

  const passwordStrength = getPasswordStrength(form.password);

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-top">
          <div className="login-logo">🚀</div>
          <h1>{isRegister ? 'Crear cuenta' : 'Bienvenido'}</h1>
          <p>{isRegister ? 'Regístrate y comienza a organizar tus tareas' : 'Ingresa para administrar tu tablero Kanban'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="login-group">
              <label>Nombre completo</label>
              <input
                type="text"
                name="name"
                placeholder="Tu nombre completo"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="login-group">
            <label>Correo</label>
            <input
              type="email"
              name="email"
              placeholder="admin@gmail.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-group">
            <label>Contraseña</label>
            <div className="password-input-container">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Mínimo 6 caracteres"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            {isRegister && (
              <>
                <div className="password-strength">
                  <div className="strength-bar">
                    <div
                      className={`strength-fill ${passwordStrength.level}`}
                      style={{ width: passwordStrength.width }}
                    ></div>
                  </div>
                  <span className="strength-text" style={{ color: passwordStrength.color }}>
                    {passwordStrength.text}
                  </span>
                </div>
                <p className="password-hint">Usa mayúsculas, minúsculas y números para un password más seguro.</p>
              </>
            )}
          </div>

          {isRegister && (
            <div className="login-group">
              <label>Confirmar contraseña</label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Repite tu contraseña"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <button type="submit" className="login-btn">
            {isRegister ? 'Crear cuenta' : 'Ingresar'}
          </button>

          <button
            type="button"
            className="register-toggle"
            onClick={() => {
              setIsRegister(!isRegister);
              setShowPassword(false);
              setForm({ name: '', email: '', password: '', confirmPassword: '' });
            }}
          >
            {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
          </button>

          <p className="login-note">
            Prueba con: admin@gmail.com / 123456, manuel@gmail.com / 123456 o juan@gmail.com / 123456
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;