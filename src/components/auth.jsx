import { useState } from "react";
import { auth, googleProvider } from "../config/Firebase_config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  console.log(auth?.currentUser?.email);

  const signIn = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
    }
  };

  const signInwithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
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
    <div className="auth">
      <h2 className="auth-title">Authentication</h2>
      <input
        className="input"
        placeholder="Email.."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="input"
        type="password"
        placeholder="Password.."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="auth-actions">
        <button className="btn" onClick={signIn}>
          Sign In
        </button>
        <button className="btn" onClick={signInwithGoogle}>
          Sign In with Google
        </button>
        <button className="btn ghost" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Auth;
