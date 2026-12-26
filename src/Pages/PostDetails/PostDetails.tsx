import { useContext } from "react";
import PostCard from "../../Components/PostCard/PostCard";
import { TokenContext } from "../../context/TokenContext";
import { useQuery } from "@tanstack/react-query";
import { GetSinglePost } from "../../services/Post.service";
import axios from "axios";
import toast from "react-hot-toast";
import PostSkeleton from "../../Components/PostSkeleton/PostSkeleton";
import { useParams } from "react-router-dom";

export default function PostDetails() {

    const{userToken} = useContext(TokenContext);
    const {postId} = useParams();


    const {data , isError , error ,isLoading} = useQuery({
        queryKey :['PostDetails' , postId],
        queryFn :()=>GetSinglePost(userToken! , postId!)
    })


  return (
    <>
    {isError && axios.isAxiosError(error) && toast.error(error.response?.data.message)}
    {isLoading && <PostSkeleton/>}
    {data && data.data && 

    <div className="flex justify-center">

        <PostCard post={data.data.post} viewDetailsFlag={false}/>
    </div>
}

    </>
  )
}
