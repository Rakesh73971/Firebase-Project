import { useState, useEffect } from "react";
import { auth, googleProvider } from "../config/Firebase_config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const Navbar = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        setShowAuthForm(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = async (e) => {
    e?.preventDefault();
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      setEmail("");
      setPassword("");
      setShowAuthForm(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const signInwithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      setShowAuthForm(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">Movie App</h1>
        <div className="navbar-actions">
          {currentUser ? (
            <>
              <span className="navbar-user">Welcome, {currentUser.email}</span>
              <button className="btn btn-outline" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setIsLogin(true);
                  setShowAuthForm(!showAuthForm);
                }}
              >
                Login
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setIsLogin(false);
                  setShowAuthForm(!showAuthForm);
                }}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>

      {showAuthForm && !currentUser && (
        <div className="auth-dropdown">
          <form className="auth-form" onSubmit={signIn}>
            <h3>{isLogin ? "Login" : "Sign Up"}</h3>
            <input
              className="input"
              type="email"
              placeholder="Email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary btn-full">
              {isLogin ? "Login" : "Sign Up"}
            </button>
            <button
              className="btn btn-google btn-full"
              onClick={signInwithGoogle}
            >
              Continue with Google
            </button>
            <button
              type="button"
              className="btn-link"
              onClick={() => setShowAuthForm(false)}
            >
              Close
            </button>
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

