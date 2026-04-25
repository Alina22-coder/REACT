import type { FC } from "react";
import type { IUser } from "../../models/users/IUser";

type UserPropType = {
  user: IUser;
};

export const UserComponent: FC<UserPropType> = ({ user }) => {
  return <div>{user.name}</div>;
};

export default UserComponent;
