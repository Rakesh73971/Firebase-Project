import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { db, auth } from "./config/Firebase_config";
import {
  getDocs,
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [movieList, setMovieList] = useState([]);
  const [isAuth, setIsAuth] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // New Movie States
  const [newMovieTitle, setNewMovieTitle] = useState("");
  const [newReleaseDate, setNewReleaseDate] = useState("");
  const [isNewMovieOscar, setIsNewMovieOscar] = useState(false);

  const [updateTitles, setUpdateTitles] = useState({});

  const movieCollectionRef = collection(db, "movies");

  const getMovieList = async () => {
    try {
      const data = await getDocs(movieCollectionRef);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setMovieList(filteredData);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMovie = async (id) => {
    const movieDoc = doc(db, "movies", id);
    await deleteDoc(movieDoc);
    await getMovieList();
  };

  const updateMovieTitle = async (id) => {
    const newTitle = updateTitles[id];
    if (!newTitle) return;

    const movieDoc = doc(db, "movies", id);
    await updateDoc(movieDoc, { title: newTitle });
    await getMovieList();

    setUpdateTitles((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // 🔥 AUTH LISTENER WITH LOADING
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuth(!!user);
      setLoadingAuth(false); // auth check completed

      if (user) {
        getMovieList();
      }
    });

    return () => unsubscribe();
  }, []);

  const onsubmitMovie = async () => {
    try {
      await addDoc(movieCollectionRef, {
        title: newMovieTitle,
        releaseDate: newReleaseDate,
        receiveAnOscar: isNewMovieOscar,
        userId: auth?.currentUser?.uid,
      });

      getMovieList();
      setNewMovieTitle("");
      setNewReleaseDate("");
      setIsNewMovieOscar(false);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔵 Show Loading Screen While Checking Auth
  if (loadingAuth) {
    return (
      <div className="loading-screen">
        <h2>Checking Authentication...</h2>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />

      {isAuth ? (
        <>
          <div className="movie-form">
            <input
              type="text"
              className="input large"
              placeholder="movie title..."
              value={newMovieTitle}
              onChange={(e) => setNewMovieTitle(e.target.value)}
            />

            <input
              placeholder="Release Date..."
              type="number"
              value={newReleaseDate}
              onChange={(e) => setNewReleaseDate(e.target.value)}
            />

            <input
              type="checkbox"
              checked={isNewMovieOscar}
              onChange={(e) => setIsNewMovieOscar(e.target.checked)}
            />
            <label>Received an Oscar</label>

            <button onClick={onsubmitMovie}> Submit Movie </button>
          </div>

          <div className="movie-list">
            {movieList.map((movie) => (
              <div key={movie.id} className="movie-card">
                <h1 style={{ color: movie.receiveAnOscar ? "green" : "red" }}>
                  {movie.title}
                </h1>

                <p className="movie-date">Date: {movie.releaseDate}</p>

                <div className="movie-actions">
                  <button className="btn" onClick={() => deleteMovie(movie.id)}>
                    Delete
                  </button>

                  <input
                    className="input small"
                    placeholder="new title..."
                    value={updateTitles[movie.id] || ""}
                    onChange={(e) =>
                      setUpdateTitles((prev) => ({
                        ...prev,
                        [movie.id]: e.target.value,
                      }))
                    }
                  />

                  <button
                    className="btn"
                    onClick={() => updateMovieTitle(movie.id)}
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="welcome-message">
          <h2>Welcome to Movie App</h2>
          <p>Please sign in or create an account to manage your movies.</p>
        </div>
      )}
    </div>
  );
}

export default App;
