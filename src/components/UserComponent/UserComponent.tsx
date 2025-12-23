import {memo} from "react";

// memo запобігає зайвим ререндерам,
// якщо пропси компонента не змінюються
export const UserComponent = memo(() => {

    // Лог для перевірки рендерів UserComponent
    console.log('user')

    // JSX компонента
    return (
        <div>
            user
        </div>
    );
});