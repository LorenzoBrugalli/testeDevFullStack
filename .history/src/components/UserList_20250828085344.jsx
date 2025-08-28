import UserRow from "./UserRow";

export default function UserList({ users = []}) {
    return(
        <div className="user-list">
            {users.map((u) => (
                <UserRow key={u.id} user={u}/>
            ))}
        </div>
    );
}