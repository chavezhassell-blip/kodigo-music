export default function SongCard({ song, onDelete }) {
    return (
        <div className="card">
            <div className="cover">🎶</div>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
            <span className="tag">{song.genre}</span>
            {onDelete && (
                <button className="btn-delete" onClick={() => onDelete(song.id)}>
                    Eliminar
                </button>
            )}
        </div>
    );
}