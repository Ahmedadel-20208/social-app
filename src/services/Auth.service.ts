import { BASE_URL } from "../constant/enviroment";
import axios from "axios";
import type { Formvalue } from "../types/auth.type";




export async function signUp(dataForm:Formvalue){
   const {data} =await axios.post( `${BASE_URL}/users/signup`, dataForm,{
    headers: {
        "Content-Type": "application/json"
    }
   })
   return data;
   
}

export async function logIn(dataForm:Pick<Formvalue, "email" | "password">){
   const {data} =await axios.post( `${BASE_URL}/users/signin`, dataForm,{
    headers: {
        "Content-Type": "application/json"
    }
   })
   return data;
   
}

export async function getUserProfile(token:string){
   const {data} =await axios.get( `${BASE_URL}/users/profile-data`,{
    headers: {
        Authorization : `Bearer ${token}`
    }
   })
   return data;
   
}

export async function getUserPosts(token:string , userId :string){
   const {data} =await axios.get( `${BASE_URL}/users/${userId}/posts`,{
    headers: {
        Authorization : `Bearer ${token}`
    }
   })
   return data;
   
}


