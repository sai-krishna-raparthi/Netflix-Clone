import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword, 
    getAuth, 
    signOut,
    signInWithEmailAndPassword } from "firebase/auth";
import { 
    addDoc, 
    collection, 
    getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyADZGL8ns7PIq2Jm6Snpcm2y1EXQJtzpBY",
  authDomain: "netflix-clone-53ef8.firebaseapp.com",
  projectId: "netflix-clone-53ef8",
  storageBucket: "netflix-clone-53ef8.firebasestorage.app",
  messagingSenderId: "542830983753",
  appId: "1:542830983753:web:d790d1781ceb22f456dd98"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password );
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));

    }
}

const login = async (email, password)=>{
    try{
        await signInWithEmailAndPassword(auth, email, password);                
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout = ()=>{
    return signOut(auth);
}

export {auth, db, login, signup, logout};