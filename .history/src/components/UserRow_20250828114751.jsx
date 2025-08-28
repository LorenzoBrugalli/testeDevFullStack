import { useState } from "react";

export default function UserRow({ user, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="user-row">
      <div className="avatar">👤</div>

      <div className="info">
        <div className="email">{user.email}</div>
        <div className="name">{user.nome}</div>
        <div className="cpf">CPF: {user.cpf}</div>
        <div className="senha">
          Senha: {showPass ? user.senha : "••••••"}
          <button className="toggle-pass" onClick={() => setShowPass(v => !v)}>
            {showPass ? "Ocultar" : "Mostrar"}
          </button>
        </div>
      </div>

      <div className="actions" style={{ position: "relative" }}>
        <button className="btn acoes" onClick={() => setOpen(v => !v)}>Ações ▾</button>

        {open && (
          <div className="dropdown" onMouseLeave={() => setOpen(false)}>
            <button className="drop-item" onClick={() => onEdit(user)}>Editar</button>
            <button className="drop-item danger" onClick={() => onDelete(user.id)}>Excluir</button>
          </div>
        )}
      </div>
    </div>
  );
}
