import { Link } from "react-router-dom";

export const Menu = () => {
  return (
    <ul>
      <li>
        <Link to="/users">users</Link>
      </li>
      <li>
        <Link to="/posts">posts</Link>
      </li>
      <li>
        <Link to="/comments">comments</Link>
      </li>
      <li>
        <Link to="/photos">photos</Link>
      </li>
      <li>
        <Link to="/complex">complex</Link>
      </li>
    </ul>
  );
};
