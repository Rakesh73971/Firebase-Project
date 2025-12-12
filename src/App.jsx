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

  //New Movie States
  const [newMovieTitle, setNewMovieTitle] = useState("");
  const [newReleaseDate, setNewReleaseDate] = useState();
  const [isNewMovieOscar, setIsNewMovieOscar] = useState(false);

  const [updateTitle, setUpdateTitle] = useState("");

  const movieCollectionRef = collection(db, "movies");
  const getMovieList = async () => {
    try {
      const data = await getDocs(movieCollectionRef);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      console.log(filteredData);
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
    const movieDoc = doc(db, "movies", id);
    await updateDoc(movieDoc, { title: updateTitle });
    await getMovieList();
    setUpdateTitle("");
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuth(!!user);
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
    } catch (err) {
      console.error(err);
    }
  };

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
              onChange={(e) => setNewReleaseDate(Number(e.target.value))}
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
                    placeholder="new title.."
                    onChange={(e) => setUpdateTitle(e.target.value)}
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
