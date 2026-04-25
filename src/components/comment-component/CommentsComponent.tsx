import { useEffect } from "react";
import { commentsActions } from "../../redux/slices/CommentSlice";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import type { IComment } from "../../models/comments/IComment";
import { CommentComponent } from "./CommentComponent";

function CommentsComponnet() {
  const dispatch = useAppDispatch();

  const comments = useAppSelector((state) => state.commentStoreSlice.comment);

  useEffect(() => {
    dispatch(commentsActions.loadComments());
  }, []);

  return (
    <div>
      {comments.map((comment: IComment) => (
        <CommentComponent key={comment.id} comment={comment} />
      ))}
    </div>
  );
}

export default CommentsComponnet;
