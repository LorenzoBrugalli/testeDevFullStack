import { useState } from "react";

export default function UserRow({ user}){
    const [open, setOpen] = useState(false);

    return(
        <div className="user-row">
            <div className="avatar" aria-hi></div>
        </div>
    )
}