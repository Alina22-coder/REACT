import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { userActions } from "../../redux/slices/UserSlice";
import { postActions } from "../../redux/slices/PostSlice";
import { commentsActions } from "../../redux/slices/CommentSlice";
import { photosActions } from "../../redux/slices/PhotosSlice";

export const ComplexPage = () => {
  const dispatch = useAppDispatch();
  const {
    userStoreSlice: { users },
    postStoreSlice: { post },
    commentStoreSlice: { comment },
    photosStoreSlice: { photo },
  } = useAppSelector((state) => state);

  useEffect(() => {
    if (!users.length) {
      dispatch(userActions.loadUsers());
    }
    if (!post.length) {
      dispatch(postActions.loadPosts());
    }
    if (!comment.length) {
      dispatch(commentsActions.loadComments());
    }
    if (!photo.length) {
      dispatch(photosActions.loadPhotos());
    }
  }, []);

  return <div></div>;
};
