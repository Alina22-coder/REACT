import type { FC } from "react";
import type { IPost } from "../../models/posts/IPost";

type PostPropType = {
  post: IPost;
};

export const PostComponent: FC<PostPropType> = ({ post }) => {
  return <div>{post.title}</div>;
};
