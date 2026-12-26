import { Heart, Share2 } from "lucide-react";
import type { PostItem } from "../../types/Post.type";
import { Link } from "react-router-dom";
import CommentPost from "../CommentPost/CommentPost";
import AllComments from "../AllComments/AllComments";
import CreateComment from "../CreateComment/CreateComment";
import PostDropDown from "../PostDropDown/PostDropDown";
import { useContext } from "react";
import { UserDataContext } from "../../context/UserDataContext";

export default function PostCard({
  post,
  viewDetailsFlag,
}: {
  post: PostItem;
  viewDetailsFlag: boolean;
}) {

  const {UserData} = useContext(UserDataContext);


  return (
    <>
      <div className="bg-white mx-auto my-3 dark:bg-gray-800 border linkedin-border rounded-lg shadow-sm max-w-xl w-full overflow-hidden">
        <div className="p-4">
          {/* Post Header */}
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center space-x-3">
              <img
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                src={post.user.photo}
                alt="User Avatar"
              />
              <div className="text-sm min-w-0">
                <a
                  href="#"
                  className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400"
                >
                  {post.user.name}
                </a>
                <p className="text-xs text-secondary truncate">
                  {post.user.username}
                </p>
                <p className="text-xs text-secondary flex items-center">
                  {post.createdAt}
                  <svg
                    className="w-3 h-3 text-secondary"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8zm8-6.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM6 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V8zm5.472.088a1.144 1.144 0 0 0-1.944-.972 1.144 1.144 0 1 0 1.944.972zM4.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                  </svg>
                </p>
              </div>
            </div>
            <button aria-label="More options" className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 -mt-1 -mr-1.5">
             {post.user._id === UserData?._id && <PostDropDown postId={post._id} /> }
             
            </button>
          </div>
          {/* Post Content */}
          <div className="text-sm text-primary mb-3 break-words">
            <p>
              {post.body}{" "}
              <a
                href="#"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                #devops
              </a>
            </p>
          </div>
          {/* Media (Optional - Example Image) */}
          {post.image && (
            <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
              <img
                src={post.image}
                alt="Post media content"
                className="w-full object-cover"
              />
            </div>
          )}
          {/* Engagement Stats */}
          <div className="flex items-center justify-between text-xs text-secondary mb-2">
            <div className="flex items-center space-x-1">
              <Heart strokeWidth={1} />
              <span className="hover:text-blue-600 hover:underline cursor-pointer">
                {post.likesCount}
              </span>
            </div>
            <div className="space-x-2">
              <span className="hover:text-blue-600 hover:underline cursor-pointer">
                {post.commentsCount}comments
              </span>
              <span>•</span>
              <span className="hover:text-blue-600 hover:underline cursor-pointer">
                {post.sharesCount} share
              </span>
              {viewDetailsFlag && (
                <Link to={`/user/PostDetails/${post.id}`}>ViewDetails</Link>
              )}
            </div>
          </div>
          {/* Action Bar */}
          <div className="border-t linkedin-border pt-2 flex justify-around text-sm font-medium text-gray-600 dark:text-gray-300">
            <button
              aria-label="Like"
              className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150"
            >
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  xmlns="http://www.w3.org/2000/svg"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19.1959 6.98709C17.5699 4.89134 14.3061 5.24282 13.1635 7.63669C12.6965 8.61527 11.3035 8.61527 10.8365 7.63669C9.69394 5.24282 6.43011 4.89135 4.8041 6.98709L4.49475 7.38581C3.08665 9.2007 3.28996 11.7888 4.96418 13.3616L11.9168 19.8928C11.9479 19.922 11.9753 19.9477 12 19.9708C12.0247 19.9477 12.0521 19.922 12.0832 19.8928L19.0358 13.3616C20.71 11.7888 20.9133 9.2007 19.5052 7.38581L19.1959 6.98709ZM12 6.62866C13.7697 3.5573 18.1553 3.19885 20.381 6.06759L20.6904 6.46631C22.5728 8.89249 22.301 12.3524 20.0628 14.4548L13.0927 21.0026C12.9885 21.1005 12.8747 21.2075 12.7673 21.2902C12.6438 21.3853 12.4712 21.4954 12.2407 21.5406C12.0818 21.5718 11.9182 21.5718 11.7593 21.5406C11.5288 21.4954 11.3562 21.3853 11.2327 21.2902C11.1253 21.2075 11.0115 21.1005 10.9073 21.0026L3.93717 14.4548C1.69903 12.3524 1.42724 8.8925 3.30962 6.46632L3.61898 6.06759C5.84473 3.19885 10.2303 3.55729 12 6.62866Z"
                  fill="#000000"
                />
              </svg>
              <span>Like</span>
            </button>
            <button
              aria-label="Comment"
              className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150"
            >
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                />
              </svg>
              <span>Comment</span>
            </button>
            <button
              aria-label="Repost"
              className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150"
            >
              <Share2 strokeWidth={1} />
              <span>Share</span>
            </button>
          </div>
          {/*display top comment */}
          {viewDetailsFlag && post.topComment && (
            <CommentPost comment={post.topComment} />
          )}
          {/*display ALL comments */}
          {!viewDetailsFlag && <AllComments postId={post.id} />}
          {/*create comment from */}
          <CreateComment postId={post.id} />
        </div>
      </div>
    </>
  );
}
