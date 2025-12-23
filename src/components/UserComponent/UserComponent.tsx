import {type FC, memo} from "react";

// foo — функція, яка нічого не приймає і нічого не повертає
// arr — масив чисел
export const UserComponent:FC<{foo: () => void, arr:number[]}> = memo(
    ({arr}) => {

        // Лог для перевірки рендерів UserComponent
        console.log('user');

        // Виводимо масив у консоль
        // Посилання на arr не змінюється завдяки useMemo
        console.log(arr);

        // JSX компонента
        return (
            <div>
                user
            </div>
        );
    }
)