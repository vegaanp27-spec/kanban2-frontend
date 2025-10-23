import React, { useState } from 'react';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', fullName: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function validate() {
    if (!form.username.trim()) return 'Username requerido';
    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) return 'Email inválido';
    if (!form.fullName.trim()) return 'Nombre completo requerido';
    if (form.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
    return null;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMessage(null);
    const err = validate();
    if (err) {
      setMessage({ type: 'error', text: err });
      return;
    }

    setLoading(true);
    try {
      const base = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';
      const url = `${base}/api/users/register`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await resp.json().catch(() => null);
      if (!resp.ok) {
        const text = (data && data.message) || `Error ${resp.status}`;
        setMessage({ type: 'error', text });
      } else {
        setMessage({ type: 'success', text: 'Registro exitoso' });
        setForm({ username: '', email: '', fullName: '', password: '' });
      }
    } catch (err) {
      // Connection refused or network errors will be caught here
      const base = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';
      const url = `${base}/api/users/register`;
      setMessage({ type: 'error', text: `Error al conectar con ${url}: ${err.message || 'no se pudo conectar con el servidor'}` });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register">
      <h2>Registro de usuario</h2>
      <form onSubmit={onSubmit} className="register-form" aria-label="Registro">
        <label>
          Usuario
          <input name="username" value={form.username} onChange={onChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={onChange} required />
        </label>

        <label>
          Nombre completo
          <input name="fullName" value={form.fullName} onChange={onChange} required />
        </label>

        <label>
          Contraseña
          <input name="password" type="password" value={form.password} onChange={onChange} required />
        </label>

        <button type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Registrar'}</button>
      </form>

      {message && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}
    </div>
  );
}
