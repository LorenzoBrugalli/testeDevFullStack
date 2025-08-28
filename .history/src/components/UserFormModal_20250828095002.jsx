import { useState } from "react";

export default function UserFormModal({ onClose, onSave}){
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [cpf, setCpf] = useState("");
    const [senha, setSenha] = useState("");

    function handleSubmit(e) {
    e.preventDefault();
    if (!nome || !email || !cpf || !senha) {
      alert("Preencha todos os campos!");
      return;
    }
    onSave({ nome, email, cpf, senha });
  }

  return(
    <div className="modal-overlay">
        <div className="modal">
            <h2>Novo Usuário</h2>
            <form onSubmit={handleSubmit} className="form">
                <div className="field">
                    <label>Nome</label>
                    <input value={nome} onChange={(e) => setNome(e.target.value)}/>
                </div>
                <div className="field">
                    <label>Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div className="field">
                    <label>CPF</label>
                    <input value={cpf} onChange={(e) => setCpf(e.target.value)}/>
                </div>
                <div className="field">
                    <label>Senha</label>
                    <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)}/>
                </div>

                <div className="actions">
                    <button type="submit" className="btn primary">Salvar</button>
                    <button type="button" className="btn" onClick={onClose}>Cancelar</button>
                </div>
            </form>
        </div>
    </div>
  )

}