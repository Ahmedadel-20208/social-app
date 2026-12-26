import { useQuery } from "@tanstack/react-query"
import { getUserPosts } from "../../services/Auth.service"
import { useContext } from "react"
import { TokenContext } from "../../context/TokenContext"
import { UserDataContext } from "../../context/UserDataContext";
import axios from "axios";
import toast from "react-hot-toast";
import PostSkeleton from "../PostSkeleton/PostSkeleton";
import PostCard from "../PostCard/PostCard";
import type { PostItem } from "../../types/Post.type";


export default function UserPosts() {
  const {userToken} = useContext(TokenContext);
  const {UserData} = useContext(UserDataContext);

  const {data , isLoading , isError , error } = useQuery({
    queryKey:['usePosts'],
    queryFn: ()=> getUserPosts(userToken!,UserData?.id!),
    select : (data) => data?.data
  
  })
  console.log({data , isLoading , isError , error });
  
  return (
    <>
    {isError && axios.isAxiosError(error) && toast.error(error.response?.data.message)}
    {isLoading ? <PostSkeleton /> : data?.posts.map( (post:PostItem) =>{
      return <PostCard post={post} viewDetailsFlag={true} />
    })}
      
    </>
  )
}
