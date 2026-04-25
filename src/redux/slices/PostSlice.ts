import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { IPost } from "../../models/posts/IPost";
import { getAll } from "../../services/api.service";
import type { PayloadAction } from "@reduxjs/toolkit";

type PostSliceType = {
  post: IPost[];
};

const initPostSliceState: PostSliceType = { post: [] };

const loadPosts = createAsyncThunk("loadPosts", async (_, thunkAPI) => {
  const posts = await getAll<IPost[]>("/posts");
  console.log(posts);
  return thunkAPI.fulfillWithValue(posts);
});

export const postSlice = createSlice({
  name: "postSlice",
  initialState: initPostSliceState,
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(
      loadPosts.fulfilled,
      (state, action: PayloadAction<IPost[]>) => {
        state.post = action.payload;
      },
    ),
});

export const postActions = { ...postSlice.actions, loadPosts };
