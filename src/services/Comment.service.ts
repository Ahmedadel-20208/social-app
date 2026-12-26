import axios from "axios";
import { BASE_URL } from "../constant/enviroment";


export async function GetPostCommentS(token:string , postId:string) {
    const {data} = await axios.request({
        url:`${BASE_URL}/posts/${postId}/comments?page=1&limit=10`,
        method:'GET',
        headers:{
            Authorization:`Bearer ${token}`
        }
    })

    return data ;
    
}

export async function CreateComment(token:string , postId:string , fd:FormData) {
    const {data} = await axios.request({
        url:`${BASE_URL}/posts/${postId}/comments`,
        method:'post',
        headers:{
            Authorization:`Bearer ${token}`
        },
        data :fd

    })

    return data ;
}
