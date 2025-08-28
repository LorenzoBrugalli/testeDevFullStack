import { useState } from "react";

export default function UserRow({ user}){
    const [open, setOpen] = useState(false);
    const [showPass, setShowPass] = useState(false);
    return(
        <div className="user-row">
            <div className="avatar" aria-hidden>👤</div>

            <div className="info">
                <div className="email">{user.email}</div>
                <div className="name">{user.nome}</div>
                <div className="cpf">CPF: {user.cpf}</div>
                <div className="senha">
                    Senha: {showPass ? user.senha : "****"}</div>
                    <button 
                    className="toggle-pass"
                    onClick={() => setShowPass(!showPass)}
                    >
                        {showPass ? "Ocultar" : "Mostrar"}
                    </button>
            </div>

            <div className="actions">
                <button className="btn" onClick={() => setOpen(v => !v)}>Ações ▾</button>
                {open && (
                    <div className="dropdown" onMouseLeave={() => setOpen(false)}>
                        <button className="drop-item">Visualizar</button>
                        <button className="drop-item">Editar</button>
                        <button className="drop-item danger">Excluir</button>
                    </div>
                )}    
            </div>
        </div>
    );
}