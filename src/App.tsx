import './App.css'
import {UsersComponent} from "./components/UsersComponent/UsersComponent.tsx";

// Кореневий компонент додатку
function App() {

    // Лог у консоль — спрацьовує при кожному рендері App
    console.log('app');

    // JSX, який буде відображений на сторінці
    return (
    <div>
        {/* Підключаємо компонент з користувачами */}
        <UsersComponent/>
    </div>
  )
}

// Експортуємо App, щоб використати в index.js / main.jsx
export default App;
