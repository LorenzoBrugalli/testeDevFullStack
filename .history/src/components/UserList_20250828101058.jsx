import UserRow from "./UserRow.jsx";

export default function UserList({ users = [], onEdit, onDelete }) {
  return (
    <div className="user-list">
      {users.map((u) => (
        <UserRow key={u.id} user={u} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
