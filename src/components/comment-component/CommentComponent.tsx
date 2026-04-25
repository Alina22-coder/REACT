import type { FC } from "react";
import type { IComment } from "../../models/comments/IComment";

type CommentPropType = {
  comment: IComment;
};

export const CommentComponent: FC<CommentPropType> = ({ comment }) => {
  return <div>{comment.name}</div>;
};
