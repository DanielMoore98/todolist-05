import {useState} from "react";

type PropsType = {
    title: string,
    changeTitle: (newTitle: string) => void,
}

export const EditableSpan = ({title, changeTitle} : PropsType) => {
    const [editMode, setEditMode] = useState<boolean>(false)
    const [titleInput, setTitleInput] = useState<string>(title)
    const onEditMode = () => setEditMode(true)
    const offEditMode = () => {
        changeTitle(titleInput)
        setEditMode(false)
    }
    return (
        editMode
        ? <input
            autoFocus
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            onBlur={offEditMode}
            onKeyDown={(e) => {e.key === 'Enter' && offEditMode()}}
            />
        :<span onDoubleClick={onEditMode}>{title}</span>
    );
};

