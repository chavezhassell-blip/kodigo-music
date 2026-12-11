import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Library from "./pages/Library";

const initialSongs = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", genre: "Pop" },
  { id: 2, title: "Bohemian Rhapsody", artist: "Queen", genre: "Rock" },
  { id: 3, title: "Despacito", artist: "Luis Fonsi", genre: "Reggaeton" },
];

export default function App() {
  const [songs, setSongs] = useState(() => {
    const saved = localStorage.getItem("songs");
    return saved ? JSON.parse(saved) : initialSongs;
  });

  useEffect(() => {
    localStorage.setItem("songs", JSON.stringify(songs));
  }, [songs]);

  const addSong = (song) => setSongs([...songs, { ...song, id: Date.now() }]);
  const deleteSong = (id) => setSongs(songs.filter((s) => s.id !== id));

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home songs={songs} />} />
          <Route
            path="/biblioteca"
            element={<Library songs={songs} onAdd={addSong} onDelete={deleteSong} />}
          />
        </Routes>
      </main>
    </>
  );
}