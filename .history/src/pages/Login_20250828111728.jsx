import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { seedUsersIfEmpty, login, getCurrentUser } from "../services/auth";
import logo from"../assets/logo.png";

export default function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    seedUsersIfEmpty();
    const logged = getCurrentUser();
    if (logged) navigate("/usuarios", { replace: true });
  }, [navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    const user = login(cpf, senha);
    if (!user) {
      setErro("CPF ou senha inválidos.");
      return;
    }
    navigate("/usuarios", { replace: true });
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit}>
        <img src={logo} alt="Logo" className="login-logo"/>
        <h2>FAÇA O SEU LOGIN</h2>

        
        <input
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
        />

        <div className="pass-row">
          <input placeholder="SENHA"
            type={show ? "text" : "password"}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          
        </div>

        {erro && <div className="error">{erro}</div>}

        <button type="submit" className="btn primary wfull">Acessar</button>
      </form>
    </div>
  );
}
