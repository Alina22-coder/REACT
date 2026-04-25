import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { postActions } from "../../redux/slices/PostSlice";
import type { IPost } from "../../models/posts/IPost";
import { PostComponent } from "./PostComponent";
function PostsComponent() {
  const dispatch = useAppDispatch();

  const posts = useAppSelector((state) => state.postStoreSlice.post);

  useEffect(() => {
    dispatch(postActions.loadPosts());
  }, []);

  return (
    <div>
      {posts.map((post: IPost) => (
        <PostComponent key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostsComponent;
