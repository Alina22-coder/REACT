import { useContext } from "react";
import { MyContext } from "../context/MyContextProvider";
import "./AA.css";

function AA() {
  const { theme } = useContext(MyContext);

  return (
    <div className={theme}>
      this is component AA, and theme value is - {theme}{" "}
    </div>
  );
}

export default AA;
