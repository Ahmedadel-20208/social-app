import { useContext } from "react";
import PostCard from "../PostCard/PostCard";
import { TokenContext } from "../../context/TokenContext";
import { GetAllPosts } from "../../services/Post.service";
import type { PostItem } from "../../types/Post.type";
import axios from "axios";
import toast from "react-hot-toast";
import PostSkeleton from "../PostSkeleton/PostSkeleton";
import { useQuery } from "@tanstack/react-query";


export default function Allposts() {
  const {userToken}= useContext(TokenContext);


 const {data , isError , error , isLoading} = useQuery({
  queryKey :["postList"],
  queryFn :()=> GetAllPosts(userToken!),
  refetchOnMount:true
 })

  return (
    <>
    {isError && axios.isAxiosError(error) && toast.error(error.response?.data.message)}
    {isLoading && <PostSkeleton/>}
      { data?.data?.posts?.map((post:PostItem) => {
        return <PostCard key={post.id} post={post}viewDetailsFlag={true} />
      })}
        
        
      
    </>
  )
}
