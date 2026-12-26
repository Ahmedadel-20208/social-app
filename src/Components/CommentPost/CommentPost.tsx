import type { CommentType } from "../../types/Post.type";

export default function CommentPost({ comment }: { comment: CommentType }) {
  return (
    <>
      <div className="border rounded-md bg-slate-100 p-3 ml-3 my-3">
        <div className="flex gap-3 items-center">
          <img
            src={comment?.commentCreator?.photo}
            className="object-cover w-8 h-8 rounded-full 
                      border-2 border-emerald-400  shadow-emerald-400
                      "
            alt={comment?.commentCreator?.name}
          />
          <h3 className="font-bold">{comment?.commentCreator?.username}</h3>
        </div>
        <p className="text-gray-600 mt-2">{comment?.content}</p>
      </div>
    </>
  );
}
