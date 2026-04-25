import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { photosActions } from "../../redux/slices/PhotosSlice";
import type { IPhoto } from "../../models/photos/IPhoto";
import { PhotoComponent } from "./PhotoComponent";

function PhotosComponent() {
  const dispatch = useAppDispatch();

  const photos = useAppSelector((state) => state.photosStoreSlice.photo);

  useEffect(() => {
    dispatch(photosActions.loadPhotos());
  }, []);

  return (
    <div>
      {photos.map((photo: IPhoto) => (
        <PhotoComponent key={photo.id} photo={photo} />
      ))}
    </div>
  );
}

export default PhotosComponent;
