import { useState } from 'react';
import './css/Login.css';

const INITIAL_FORM = {
    username: '',
    password: '',
};

export default function Login({ onSubmit }) {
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
        <main className="login-page">
            <section className="login-card">
                <header className="login-header">
                    <h1 className="login-title">Iniciar sesión</h1>
                    <p className="login-subtitle">Ingresa a tu cuenta de GP Biker</p>
                </header>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="login-field">
                        <label htmlFor="login-username" className="login-label">
                            Nombre de usuario
                        </label>
                        <input
                            id="login-username"
                            name="username"
                            type="text"
                            required
                            autoComplete="username"
                            placeholder="Tu nombre de usuario"
                            value={formData.username}
                            onChange={handleChange}
                            className="login-input"
                        />
                    </div>

                    <div className="login-field">
                        <label htmlFor="login-password" className="login-label">
                            Contraseña
                        </label>
                        <input
                            id="login-password"
                            name="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            placeholder="Tu contraseña"
                            value={formData.password}
                            onChange={handleChange}
                            className="login-input"
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Iniciar sesión
                    </button>
                </form>

                {submitted && (
                    <p className="login-success" role="status">
                        Sesión iniciada como @{formData.username}.
                    </p>
                )}

                <p className="login-footer">
                    ¿No tienes una cuenta?{' '}
                    <a href="/sign-up" className="login-link">
                        Regístrate
                    </a>
                </p>
            </section>
        </main>
    );
}
