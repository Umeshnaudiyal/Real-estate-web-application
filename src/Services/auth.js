import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { signInWithEmailAndPassword,GoogleAuthProvider } from "firebase/auth";
export const doCreateuserwithemailandpassword=async(email,password)=>{
    return createUserWithEmailAndPassword(auth,email,password);
};

export const doSignInWithEmailPassword=async(email,password)=>{
    return signInWithEmailAndPassword(auth,email,password);
};

export const doSignInWithGoogle=async()=>{
    const provider=new GoogleAuthProvider();
    const result=await signInWithPopup(auth,provider)
    return result

}

export const doSignOut=()=>{
    localStorage.clear();
    return auth.signOut();
}