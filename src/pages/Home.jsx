import SongCard from "../components/SongCard";

export default function Home({ songs }) {
    return (
        <section>
            <h2>Bienvenido a Kodigo Music</h2>
            <p>Descubre tus canciones favoritas.</p>
            <div className="grid">
                {songs.slice(0, 3).map((s) => (
                    <SongCard key={s.id} song={s} />
                ))}
            </div>
        </section>
    );
}