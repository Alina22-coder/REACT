import {UserComponent} from "../UserComponent/UserComponent.tsx";
import {useCallback, useEffect, useMemo, useState} from "react";

// Компонент, який відповідає за отримання користувачів
export const UsersComponent = () => {

    // Лог для відстеження рендерів UsersComponent
    console.log('users');

    // useMemo мемоізує значення
    // Масив буде створений лише один раз і не буде створюватися заново при кожному рендері
    const arr:number[] = useMemo(() => {
        return [11, 12, 13];
    }, []);

    // useState створює стан users (масив користувачів)
    // setUsers — функція для оновлення цього стану
    const [users, setUsers] = useState([]);

    // useCallback повертає мемоізовану функцію
    // foo НЕ буде створюватися заново при кожному рендері (поки масив залежностей порожній)
    const foo = useCallback(() => {
        console.log('test');
    }, [])

    // useEffect виконується після першого рендера компонента
    useEffect(() => {
        // Запит на сервер для отримання користувачів
        fetch("https://jsonplaceholder.typicode.com/users")
            // Перетворюємо відповідь у JSON
            .then((res) => res.json())
            // Записуємо отримані дані у стан users
            .then(value => setUsers(value));
        // useEffect виконається лише один раз (при монтуванні)
    }, [])

    // JSX, який повертає компонент
    return (
        <div>
            {/*
              Передаємо foo як prop у дочірній компонент.
              useCallback + memo = захист від зайвих ререндерів
            */}
            <UserComponent foo={foo} arr={arr}/>
        </div>
    );
};