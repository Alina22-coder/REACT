import type { FC } from "react";
import type { IPhoto } from "../../models/photos/IPhoto";

type PhotoPropType = {
  photo: IPhoto;
};

export const PhotoComponent: FC<PhotoPropType> = ({ photo }) => {
  return <div>{photo.title}</div>;
};
