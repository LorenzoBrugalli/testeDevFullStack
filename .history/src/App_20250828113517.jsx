import "./styles.css";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import UserList from "./components/UserList.jsx";
import UserFormModal from "./components/UserFormModal.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import { getAllUsers, setAllUsers, getCurrentUser, logout, seedUsersIfEmpty } from "./services/auth";

function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    seedUsersIfEmpty();
    setUsuarios(getAllUsers());
  }, []);

  function openAdd() { setEditing(null); setShowModal(true); }
  function openEdit(user) { setEditing(user); setShowModal(true); }

  function handleSave(data) {
    if (editing) {
      const updated = usuarios.map(u => (u.id === editing.id ? { ...u, ...data } : u));
      setUsuarios(updated);
      setAllUsers(updated);
    } else {
      const id = String(Date.now());
      const updated = [...usuarios, { id, ...data }];
      setUsuarios(updated);
      setAllUsers(updated);
    }
    setShowModal(false);
    setEditing(null);
  }

  function handleDelete(id) {
    if (!confirm("Tem certeza que deseja excluir?")) return;
    const updated = usuarios.filter(u => u.id !== id);
    setUsuarios(updated);
    setAllUsers(updated);
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const user = getCurrentUser();

  return (
    <div className="page">
      <header className="topbar" style={{justifyContent:"space-between"}}>
        <h1>Usuários</h1>
        <div style={{display:"flex", gap:8, alignItems:"center"}}>
          {user && <span style={{fontSize:14, color:"#555"}}>Olá, {user.nome}</span>}
          <button className="btn adicionar-sair" onClick={openAdd}>+ Adicionar</button>
          <button className="btn adicionar-sair" onClick={handleLogout}>Sair</button>
        </div>
      </header>

      <UserList users={usuarios} onEdit={openEdit} onDelete={handleDelete} />

      {showModal && (
        <UserFormModal
          initialData={editing}
          onClose={() => { setShowModal(false); setEditing(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route
          path="/usuarios"
          element={
            <ProtectedRoute>
              <UsuariosPage/>
            </ProtectedRoute>
          }
        />
        {/* rota padrão: manda para /usuarios se logado, senão /login */}
        <Route
          path="*"
          element={<AuthRedirect />}
        />
      </Routes>
    </BrowserRouter>
  );
}

function AuthRedirect() {
  const user = getCurrentUser();
  return user ? <Link to="/usuarios" replace /> : <Link to="/login" replace />;
}
