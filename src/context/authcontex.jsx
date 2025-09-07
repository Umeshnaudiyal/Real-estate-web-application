import { useContext, useEffect, useState } from "react";
import { auth } from "../Services/firebase";
import { onAuthStateChanged } from "firebase/auth";
import React from 'react';
const AuthContext = React.createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {

  const [currentuser, setcurrentuser] = useState(null);
  const [userLoggedIn, setuserLoggedIn] = useState();
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, initalizeUser);
    return unsubscribe;
  }, []);

  async function initalizeUser(user) {
    if (user) {
      setcurrentuser({ ...user });
      setuserLoggedIn(true);
    }
    else {
      setcurrentuser(null);
      setuserLoggedIn(false);
    }
    setloading(false);
  }
  const val = {
    currentuser, userLoggedIn, loading
  }
  return (
    <AuthContext.Provider value={val}>
      {!loading && children}
    </AuthContext.Provider>
  )
}