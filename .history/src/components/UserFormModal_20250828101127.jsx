import { useEffect, useState } from "react";

export default function UserFormModal({ initialData = null, onClose, onSave }) {
  const [nome, setNome]   = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf]     = useState("");
  const [senha, setSenha] = useState("");

  // preenche os campos quando estiver editando
  useEffect(() => {
    if (initialData) {
      setNome(initialData.nome || "");
      setEmail(initialData.email || "");
      setCpf(initialData.cpf || "");
      setSenha(initialData.senha || "");
    }
  }, [initialData]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome || !email || !cpf || !senha) {
      alert("Preencha todos os campos!");
      return;
    }
    onSave({ nome, email, cpf, senha });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{initialData ? "Editar Usuário" : "Novo Usuário"}</h2>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label>Nome</label>
            <input value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label>CPF</label>
            <input value={cpf} onChange={(e) => setCpf(e.target.value)} />
          </div>
          <div className="field">
            <label>Senha</label>
            <input type="text" value={senha} onChange={(e) => setSenha(e.target.value)} />
          </div>

          <div className="actions">
            <button type="submit" className="btn primary">{initialData ? "Salvar alterações" : "Salvar"}</button>
            <button type="button" className="btn" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
