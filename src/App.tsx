import { Outlet } from "react-router-dom";
import { Menu } from "./components/menu/Menu";

function App() {
  return (
    <div>
      <Menu />
      <Outlet />
    </div>
  );
}

export default App;
