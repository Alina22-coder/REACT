import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { userActions } from "../../redux/slices/UserSlice";
import type { IUser } from "../../models/users/IUser";
import UserComponent from "./UserComponent";

function UsersComponent() {
  const dispatch = useAppDispatch();

  const users = useAppSelector((state) => state.userStoreSlice.users);

  useEffect(() => {
    dispatch(userActions.loadUsers());
  }, []);

  return (
    <div>
      {users.map((user: IUser) => (
        <UserComponent key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UsersComponent;
