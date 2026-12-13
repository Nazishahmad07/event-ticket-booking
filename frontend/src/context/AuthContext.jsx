import {createContext,useContext,useMemo,useState} from 'react';import api from '../services/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('evently_user'))}catch{return null}});
 const save=data=>{localStorage.setItem('evently_token',data.token);localStorage.setItem('evently_user',JSON.stringify(data.user));setUser(data.user)};
 const login=async credentials=>{const {data}=await api.post('/auth/login',credentials);save(data.data);return data.data.user};
 const register=async values=>{const {data}=await api.post('/auth/register',values);save(data.data);return data.data.user};
 const logout=()=>{localStorage.removeItem('evently_token');localStorage.removeItem('evently_user');setUser(null)};
 const value=useMemo(()=>({user,login,register,logout}),[user]);return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
