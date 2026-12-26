import axios from "axios";
import { BASE_URL } from "../constant/enviroment";




export async function GetAllPosts(token:string) {
    const{data} = await axios.get(`${BASE_URL}/posts` ,{
        headers : {
            Authorization: `Bearer ${token}`
        }
    })
    return data
}

export async function GetSinglePost(token:string , postId:string) {
    const{data} = await axios.get(`${BASE_URL}/posts/${postId}` ,{
        headers : {
            Authorization: `Bearer ${token}`
        }
    })
    return data
}

export async function CreatePosts(token:string , fd:FormData ) {
    const{data} = await axios.post(`${BASE_URL}/posts` , fd ,{
        headers : {
            Authorization: `Bearer ${token}`
        }
    })
    return data
}

export async function deletePost(token:string , postId:string ) {
    const{data} = await axios.delete(`${BASE_URL}/posts/${postId}`  ,{
        headers : {
            Authorization: `Bearer ${token}`
        }
    })
    return data
}