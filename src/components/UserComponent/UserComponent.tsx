import {type FC, memo} from "react";

// foo — функція, яка нічого не приймає і нічого не повертає
export const UserComponent:FC<{foo: () => void}> = memo(
    () => {

        // Лог для перевірки рендерів UserComponent
        console.log('user')

        // JSX компонента
        return (
            <div>
                user
            </div>
        );
    }
)