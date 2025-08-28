import "./styles.css";
import UserList from "./components/UserList";
import { useState } from "react";
import UserFormModal from "./components/UserFormModal";

export default function App(){
const [usuarios, setUsuarios] = useState([
  { id: "1", email: "miguel@senacrs.com.br", nome: "Miguel", cpf:"123.456.789-00", senha: "1234" },
  { id: "2", email: "carine@senacrs.com.br", nome: "Carine", cpf:"111.111.111-11", senha: "1234" },
  { id: "3", email: "gian@senacrs.com.br", nome: "Gian", cpf:"222.222.222-22", senha: "1234" },
]);

const[showModal, setShowModal] = useState(false);
const[editing, setEditing] = useState(null);

function openAdd(){
  setEditing(null);
  setShowModal(true);
}
function openEdit(user){
  setEditing(user);
  setShowModal(true);
}

function handleSave(data){
   if (editing) {
     
      setUsuarios(prev => prev.map(u => (u.id === editing.id ? { ...u, ...data } : u)));
    } else{
    const id = String(Date.now());
    setUsuarios(prev => [...prev, { id, ...data}]);
  }
  setShowModal(false);
  setEditing(null);
}

function handleDelete(id) {
    if (!confirm("Tem certeza que deseja excluir?")) return;
    setUsuarios(prev => prev.filter(u => u.id !== id));
  }


return (
    <div className="page">
      <header className="topbar">
        <h1>Usuários</h1>
        <button className="btn primary" onClick={openAdd}>+ Adicionar</button>
      </header>

      <UserList users={usuarios} onEdit={openEdit} onDelete={handleDelete} />

      {showModal && (
        <UserFormModal
          initialData={editing}             // quando vier algo, estamos editando
          onClose={() => { setShowModal(false); setEditing(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}