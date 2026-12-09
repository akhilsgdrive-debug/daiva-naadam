import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile, type User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../services/firebase';

interface AuthContextValue { user:User|null; loading:boolean; isAdmin:boolean; configured:boolean; register:(name:string,email:string,password:string)=>Promise<void>; login:(email:string,password:string)=>Promise<void>; logout:()=>Promise<void>; resetPassword:(email:string)=>Promise<void>; }
const AuthContext=createContext<AuthContextValue|null>(null);
export function AuthProvider({children}:{children:ReactNode}){
  const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(isFirebaseConfigured); const [isAdmin,setIsAdmin]=useState(false);
  useEffect(()=>{if(!auth){setLoading(false);return;} return onAuthStateChanged(auth,async(currentUser:User|null)=>{setUser(currentUser);setIsAdmin(false);if(currentUser){try{const token=await currentUser.getIdTokenResult();setIsAdmin(token.claims.admin===true);}catch{setIsAdmin(false);}}setLoading(false);});},[]);
  const value=useMemo<AuthContextValue>(()=>({user,loading,isAdmin,configured:isFirebaseConfigured,
    register:async(name,email,password)=>{if(!auth||!db)throw new Error('Firebase is not configured.');const result=await createUserWithEmailAndPassword(auth,email,password);await updateProfile(result.user,{displayName:name});await setDoc(doc(db,'users',result.user.uid),{email,displayName:name,language:localStorage.getItem('dn-language')||'te',createdAt:serverTimestamp(),updatedAt:serverTimestamp()});await sendEmailVerification(result.user);},
    login:async(email,password)=>{if(!auth)throw new Error('Firebase is not configured.');await signInWithEmailAndPassword(auth,email,password);},
    logout:async()=>{if(!auth)throw new Error('Firebase is not configured.');await signOut(auth);},
    resetPassword:async(email)=>{if(!auth)throw new Error('Firebase is not configured.');await sendPasswordResetEmail(auth,email);}
  }),[user,loading,isAdmin]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error('useAuth must be used within AuthProvider');return value;}
