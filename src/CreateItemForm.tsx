import {Button} from "./Button.tsx";
import {ChangeEvent, type KeyboardEvent, useState} from "react";

type PropsType = {
    createItem: (title: string) => void,
    maxTitleLength: number,
}

export const CreateItemForm = ({createItem, maxTitleLength}: PropsType) => {
    const [itemTitle, setItemTitle] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [charCount, setCharCount] = useState<number>(0)

    const changeItemTitleHandler = (event: ChangeEvent<HTMLInputElement>) => {
        if(event.currentTarget.value.length > maxTitleLength){
            setError('Title is too long')
        } else {
            setItemTitle(event.currentTarget.value)
            setCharCount(event.currentTarget.value.length)
            setError(null)
        }

    }

    const createItemHandler = () => {
        const trimmedTitle = itemTitle.trim()
        if (trimmedTitle !== '') {
            createItem(trimmedTitle)
            setItemTitle('')
        } else {
            setError('Title is required')
        }
    }

    const createItemOnEnterHandler = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && itemTitle.length <= maxTitleLength) {
            createItemHandler()
        }
    }
    return (
        <div>
            <input className={error ? 'error' : ''}
                   value={itemTitle}
                   onChange={changeItemTitleHandler}
                   onKeyDown={createItemOnEnterHandler}
            />
            <Button title={'+'}
                    onClick={createItemHandler}
                    disabled={!itemTitle.length || itemTitle.length > maxTitleLength}
            />
            {itemTitle.length !== 0 && <div>title length (max {maxTitleLength}): {charCount}</div>}
            {error && <div className={'error-message'}>{error}</div>}
        </div>

    );
};

