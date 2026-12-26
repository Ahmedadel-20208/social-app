export type User = {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export type PostItem = {
  _id: string;
  body: string;
  privacy: string;
  user: User;
  sharedPost: any;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment: CommentType;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
  image:string
}


export type CommentType = {
  _id: string
  content: string
  commentCreator: CommentCreator
  post: string
  parentComment: any
  likes: any[]
  createdAt: string
}

export type CommentCreator = {
  _id: string
  name: string
  username: string
  photo: string
}