# Treinamento Hikrobot

Deck React + Vite. Um HTML único em `dist/index.html`.

## Uso

```powershell
npm install
npm run dev
npm run build
```

O HTML pode ser aberto como prévia estática. A autenticação e os dashboards exigem a aplicação servida com a API Express e o PostgreSQL disponíveis em `/api`.

## Contas e primeiro acesso

- O login usa nome de usuário e senha; e-mail é opcional.
- O primeiro professor é provisionado pelo endpoint de bootstrap usando um nome de usuário. O segredo de bootstrap permanece somente na configuração do servidor.
- Professores criam alunos associados às próprias turmas. A senha temporária é mostrada uma única vez e exige troca no primeiro acesso.
- Novos nomes de usuário aceitam 3–32 letras, números, ponto, hífen ou sublinhado; a comparação não diferencia maiúsculas de minúsculas.
- Na migração, contas existentes recebem como nome de usuário o e-mail atual normalizado. Os IDs internos e históricos são preservados. Colisões impedem a migração e precisam de resolução manual; nenhum nome é inventado.
- Ao editar uma conta migrada, o username legado é preservado se não for alterado. Se alterado, o novo username precisa seguir o formato atual.
- Logout incrementa `session_version` no PostgreSQL e invalida todas as sessões daquele usuário, inclusive em outros dispositivos. Em falha de banco, a rota ainda envia a remoção do cookie e retorna erro. Se a requisição não alcançar o servidor, o frontend não consegue remover um cookie `HttpOnly`; a interface avisa e o logout deve ser repetido quando a API estiver disponível.

## Limite de tentativas de login

O servidor limita a cinco falhas por username normalizado em uma janela de 15 minutos. Nomes de usuário inexistentes também contam e letras maiúsculas/minúsculas compartilham o mesmo contador. O bloqueio é temporário, não desativa a conta e é mantido em memória: reiniciar a API ou executar múltiplas instâncias reinicia/divide os contadores. A configuração atual usa uma instância da API; antes de escalar, adotar armazenamento compartilhado ou limitação no proxy.

## Migração de contas existentes

`server/sql/004_usernames_and_password_rotation.sql` é executada automaticamente somente na inicialização de um banco novo. Volumes PostgreSQL existentes não reexecutam scripts de inicialização: faça backup, revise a migração e aplique-a uma única vez por procedimento DBA antes de atualizar a API. Contas antigas sem e-mail precisam receber um nome de usuário manual; colisões após normalização também precisam ser resolvidas antes de repetir a migração. Esta etapa não executa migrações em bancos.

## Slides

Cada slide é uma pasta em `src/slides/<nome>/`:

- `index.jsx` — visual
- `content.js` — textos, quiz, gate
- `styles.css` — CSS só deste slide

`App.jsx` lista os componentes e lê `content.gate` / `content.quiz` no Study Gate.

Piloto migrado: slides 1, 2 e 16. Os demais entram no mesmo formato, em lotes.

## O que ficou de fora

Vanilla antigo (`script.js`, CSS da raiz, `index.html` estático) foi removido. Dados dos slides ainda não migrados continuam em `src/data/` até o lote seguinte.
