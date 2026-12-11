import { useState } from "react";

export default function SongForm({ onAdd }) {
    const [form, setForm] = useState({ title: "", artist: "", genre: "" });
    const [errors, setErrors] = useState({});

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const validate = () => {
        const newErrors = {};
        if (!form.title.trim()) newErrors.title = "El título es obligatorio";
        if (!form.artist.trim()) newErrors.artist = "El artista es obligatorio";
        if (!form.genre.trim()) newErrors.genre = "El género es obligatorio";
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            onAdd({
                title: form.title.trim(),
                artist: form.artist.trim(),
                genre: form.genre.trim(),
            });
            setForm({ title: "", artist: "", genre: "" });
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit} noValidate>
            <h3>Agregar canción</h3>

            <input name="title" placeholder="Título" value={form.title} onChange={handleChange} />
            {errors.title && <small className="error">{errors.title}</small>}

            <input name="artist" placeholder="Artista" value={form.artist} onChange={handleChange} />
            {errors.artist && <small className="error">{errors.artist}</small>}

            <input name="genre" placeholder="Género" value={form.genre} onChange={handleChange} />
            {errors.genre && <small className="error">{errors.genre}</small>}

            <button type="submit">Agregar</button>
        </form>
    );
}