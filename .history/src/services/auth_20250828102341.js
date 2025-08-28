const USERS_KEY = "usuarios";
const SESSION_KEY = "sessionUser";

/** Garante que existam usuários no localStorage (usa seus mocks da UI) */
export function seedUsersIfEmpty() {
  const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  if (existing.length === 0) {
    const seed = [
      { id: "1", email: "miguel@senacrs.com.br", nome: "Miguel", cpf: "123.456.789-00", senha: "1234" },
      { id: "2", email: "carine@senacrs.com.br", nome: "Carine", cpf: "111.111.111-11", senha: "1234" },
      { id: "3", email: "gian@senacrs.com.br",   nome: "Gian",   cpf: "222.222.222-22", senha: "1234" },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(seed));
  }
}

export function getAllUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function setAllUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function login(cpf, senha) {
  const users = getAllUsers();
  const user = users.find(u => normalizeCpf(u.cpf) === normalizeCpf(cpf) && String(u.senha) === String(senha));
  if (!user) return null;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}

function normalizeCpf(cpf) {
  return (cpf || "").replace(/\D/g, "");
}
