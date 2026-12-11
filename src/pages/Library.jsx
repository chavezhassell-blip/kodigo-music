import SongCard from "../components/SongCard";
import SongForm from "../components/SongForm";

export default function Library({ songs, onAdd, onDelete }) {
    return (
        <section>
            <h2>Mi Biblioteca</h2>
            <SongForm onAdd={onAdd} />
            <div className="grid">
                {songs.map((s) => (
                    <SongCard key={s.id} song={s} onDelete={onDelete} />
                ))}
            </div>
        </section>
    );
}