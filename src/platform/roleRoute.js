export function redirectPathForRole(path, role) {
  if (!role) return null;

  const roleHome = role === "professor" ? "/professor" : "/aluno";
  if (
    (path === "/professor" && role !== "professor") ||
    (path === "/aluno" && role !== "aluno") ||
    (path === "/treinamento" && role !== "aluno")
  ) {
    return roleHome;
  }

  return null;
}
