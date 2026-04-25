import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { IPhoto } from "../../models/photos/IPhoto";
import { getAll } from "../../services/api.service";
import type { PayloadAction } from "@reduxjs/toolkit";

type PhotosSliceType = {
  photo: IPhoto[];
};

const initPhotosSliceState: PhotosSliceType = { photo: [] };

const loadPhotos = createAsyncThunk("loadPhotos", async (_, thunkAPI) => {
  const photos = await getAll<IPhoto[]>("/photos");
  console.log(photos);
  return thunkAPI.fulfillWithValue(photos);
});

export const photosSlice = createSlice({
  name: "photosSlice",
  initialState: initPhotosSliceState,
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(
      loadPhotos.fulfilled,
      (state, action: PayloadAction<IPhoto[]>) => {
        state.photo = action.payload;
      },
    ),
});

export const photosActions = { ...photosSlice.actions, loadPhotos };
