import { useState } from 'react';
import './css/Sign-up.css';

const INITIAL_FORM = {
    nombres: '',
    username: '',
    email: '',
    password: '',
    phone: '',
};

export default function SignUp({ onSubmit }) {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (submitted) setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit(formData);
        }
        setSubmitted(true);
    };

    return (
        <main className="signup-page">
            <section className="signup-card">
                <header className="signup-header">
                    <h1 className="signup-title">Crear cuenta</h1>
                    <p className="signup-subtitle">Regístrate para unirte a GP Biker</p>
                </header>

                <form className="signup-form" onSubmit={handleSubmit}>
                    <div className="signup-field">
                        <label htmlFor="nombres" className="signup-label">
                            Nombres
                        </label>
                        <input
                            id="nombres"
                            name="nombres"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Ej. Carlos Pérez"
                            value={formData.nombres}
                            onChange={handleChange}
                            className="signup-input"
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="username" className="signup-label">
                            Nombre de usuario
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            required
                            autoComplete="username"
                            placeholder="Ej. cperez_biker"
                            value={formData.username}
                            onChange={handleChange}
                            className="signup-input"
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="email" className="signup-label">
                            Correo electrónico
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="correo@ejemplo.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="signup-input"
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="password" className="signup-label">
                            Contraseña
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            minLength={6}
                            autoComplete="new-password"
                            placeholder="Mínimo 6 caracteres"
                            value={formData.password}
                            onChange={handleChange}
                            className="signup-input"
                        />
                    </div>

                    <div className="signup-field">
                        <label htmlFor="phone" className="signup-label">
                            Número telefónico
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="Ej. +34 600 123 456"
                            value={formData.phone}
                            onChange={handleChange}
                            className="signup-input"
                        />
                    </div>

                    <button type="submit" className="signup-button">
                        Registrarse
                    </button>
                </form>

                {submitted && (
                    <p className="signup-success" role="status">
                        Registro enviado correctamente para @{formData.username}.
                    </p>
                )}

                <p className="signup-footer">
                    ¿Ya tienes una cuenta?{' '}
                    <a href="/login" className="signup-link">
                        Inicia sesión
                    </a>
                </p>
            </section>
        </main>
    );
}
