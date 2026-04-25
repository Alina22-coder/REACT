import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { IComment } from "../../models/comments/IComment";
import { getAll } from "../../services/api.service";
import type { PayloadAction } from "@reduxjs/toolkit";

type CommnetSliceType = {
  comment: IComment[];
};

const initCommentSliceState: CommnetSliceType = { comment: [] };

const loadComments = createAsyncThunk("loadComments", async (_, thunkAPI) => {
  const comments = await getAll<IComment[]>("/comments");
  console.log(comments);
  return thunkAPI.fulfillWithValue(comments);
});

export const commentSlice = createSlice({
  name: "commentSlice",
  initialState: initCommentSliceState,
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(
      loadComments.fulfilled,
      (state, action: PayloadAction<IComment[]>) => {
        state.comment = action.payload;
      },
    ),
});

export const commentsActions = { ...commentSlice.actions, loadComments };
