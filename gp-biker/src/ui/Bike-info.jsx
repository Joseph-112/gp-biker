import { useEffect, useRef, useState } from 'react';
import './css/Bike-info.css';

const CILINDRAJE_OPTIONS = [
    { value: 'menor-100', label: 'Menores a 100 cc' },
    { value: '100-250', label: 'Entre 100 y 250 cc' },
    { value: '250-500', label: 'Entre 250 y 500 cc' },
    { value: '500-700', label: 'Entre 500 y 700 cc' },
    { value: '700-1000', label: 'Entre 700 y 1000 cc' },
];

const MARCA_OPTIONS = [
    'Yamaha',
    'Honda',
    'Kawasaki',
    'Suzuki',
    'Ducati',
    'BMW',
    'KTM',
    'Harley-Davidson',
    'Triumph',
    'Royal Enfield',
    'Bajaj',
    'Otra',
];

const INITIAL_FORM = {
    motocicleta: '',
    modelo: '',
    cilindraje: '',
    marca: '',
    imagen: null,
};

export default function BikeInfo({ onSubmit }) {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [previewUrl, setPreviewUrl] = useState('');
    const [saved, setSaved] = useState(false);
    const fileInputRef = useRef(null);

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (saved) setSaved(false);
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0] || null;
        setFormData((prev) => ({ ...prev, imagen: file }));
        setPreviewUrl(file ? URL.createObjectURL(file) : '');
        if (saved) setSaved(false);
    };

    const handleClear = () => {
        setFormData(INITIAL_FORM);
        setPreviewUrl('');
        setSaved(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit(formData);
        }
        setSaved(true);
    };

    return (
        <main className="bike-page">
            <section className="bike-card">
                <header className="bike-header">
                    <h1 className="bike-title">Información de la motocicleta</h1>
                    <p className="bike-subtitle">Registra los datos principales de tu moto</p>
                </header>

                <form className="bike-form" onSubmit={handleSubmit}>
                    <div className="bike-field">
                        <label htmlFor="motocicleta" className="bike-label">
                            Motocicleta
                        </label>
                        <input
                            id="motocicleta"
                            name="motocicleta"
                            type="text"
                            required
                            placeholder="Ej. MT-07, CBR 600RR, Ninja 400"
                            value={formData.motocicleta}
                            onChange={handleChange}
                            className="bike-input"
                        />
                    </div>

                    <div className="bike-field">
                        <label htmlFor="modelo" className="bike-label">
                            Modelo
                        </label>
                        <input
                            id="modelo"
                            name="modelo"
                            type="text"
                            required
                            placeholder="Ej. 2024"
                            value={formData.modelo}
                            onChange={handleChange}
                            className="bike-input"
                        />
                    </div>

                    <div className="bike-field">
                        <label htmlFor="cilindraje" className="bike-label">
                            Cilindraje
                        </label>
                        <select
                            id="cilindraje"
                            name="cilindraje"
                            required
                            value={formData.cilindraje}
                            onChange={handleChange}
                            className="bike-select"
                        >
                            <option value="">Selecciona un rango de cilindraje</option>
                            {CILINDRAJE_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="bike-field">
                        <label htmlFor="marca" className="bike-label">
                            Marca de la motocicleta
                        </label>
                        <select
                            id="marca"
                            name="marca"
                            required
                            value={formData.marca}
                            onChange={handleChange}
                            className="bike-select"
                        >
                            <option value="">Selecciona una marca</option>
                            {MARCA_OPTIONS.map((marca) => (
                                <option key={marca} value={marca}>
                                    {marca}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="bike-field">
                        <label htmlFor="imagen" className="bike-label">
                            Imagen de la motocicleta
                        </label>
                        <input
                            ref={fileInputRef}
                            id="imagen"
                            name="imagen"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="bike-file-input"
                        />
                        {previewUrl && (
                            <div className="bike-preview-container">
                                <img
                                    src={previewUrl}
                                    alt={formData.motocicleta || 'Vista previa de la motocicleta'}
                                    className="bike-preview-image"
                                />
                                <p className="bike-preview-name">{formData.imagen?.name}</p>
                            </div>
                        )}
                    </div>

                    <div className="bike-actions">
                        <button type="submit" className="bike-button-save">
                            Guardar
                        </button>
                        <button
                            type="button"
                            onClick={handleClear}
                            className="bike-button-clear"
                        >
                            Limpiar
                        </button>
                    </div>
                </form>

                {saved && (
                    <p className="bike-success" role="status">
                        Motocicleta {formData.marca} {formData.motocicleta} ({formData.modelo}) guardada correctamente.
                    </p>
                )}
            </section>
        </main>
    );
}
