import { useContext } from "react"
import { TokenContext } from "../../context/TokenContext"
import { useQuery } from "@tanstack/react-query"
import { GetPostCommentS } from "../../services/Comment.service"
import CommentPost from "../CommentPost/CommentPost"
import type { CommentType } from "../../types/Post.type"

export default function AllComments({postId}:{postId:string}) {
  const {userToken} = useContext(TokenContext)
  const {data} = useQuery({
        queryKey:['PostComments' , postId],
        queryFn: ()=> GetPostCommentS(userToken!,postId)
  })

  return (
    <>
      {data?.data?.comments?.map((comment:CommentType)=>{
        return <CommentPost key={comment._id} comment = {comment}/>
      })}
      
    </>
  )
}
