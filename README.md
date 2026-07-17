# 🎬 Acelera Movies - Frontend

Frontend de um catálogo de filmes desenvolvido com **Next.js** e **TypeScript**, onde usuários podem visualizar filmes cadastrados, acessar detalhes e realizar novos cadastros através de uma interface moderna e responsiva.

O projeto foi desenvolvido com foco em boas práticas de desenvolvimento frontend, utilizando componentes reutilizáveis, validação de formulários e integração com uma API backend.

---

## 🚀 Funcionalidades

* ✅ Listagem de filmes cadastrados
* ✅ Visualização dos detalhes de um filme
* ✅ Cadastro de novos filmes
* ✅ Edição de filmes existentes
* ✅ Pesquisa de filmes pelo título
* ✅ Validação de formulários
* ✅ Interface responsiva
* ✅ Feedback visual de ações do usuário

---

## 🛠️ Tecnologias utilizadas

### Frontend

* [Next.js](https://nextjs.org/) - Framework React para aplicações web
* [React](https://react.dev/) - Biblioteca para construção da interface
* [TypeScript](https://www.typescriptlang.org/) - Tipagem estática
* [Tailwind CSS](https://tailwindcss.com/) - Estilização da aplicação
* [React Hook Form](https://react-hook-form.com/) - Gerenciamento de formulários
* [Zod](https://zod.dev/) - Validação e definição de schemas
* [Sonner](https://sonner.emilkowal.ski/) - Notificações e feedbacks

---

## 📂 Estrutura do projeto

```
src/
├── app/
│   ├── movies/
│   │   ├── [id]/
│   │   └── new/
│   └── page.tsx
│
├── components/
│   ├── layout/
│   ├── movie/
│   └── ui/
│
├── hooks/
│   └── useMovies.ts
│
├── services/
│   └── movie.service.ts
│
├── schemas/
│   └── movie.schema.ts
│
└── types/
    └── movie/
```

---

## ⚙️ Como executar o projeto

### Pré-requisitos

Antes de começar, você precisa ter instalado:

* Node.js
* npm ou yarn

---

### Instalação

Clone o repositório:

```bash
git clone <repository-url>
```

Entre na pasta do projeto:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

---

### Configuração das variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Altere a URL caso sua API esteja rodando em outro endereço.

---

### Executando o projeto

Modo desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:3000
```

---

## 🖼️ Interface

A aplicação possui:

* Página inicial com catálogo de filmes;
* Busca por título;
* Cards com informações principais;
* Página de detalhes;
* Formulário reutilizável para criação e edição;
* Componentes UI compartilhados.

---

## 🔗 Integração com Backend

O frontend consome uma API REST responsável pelo gerenciamento dos filmes.

Operações disponíveis:

* Buscar todos os filmes;
* Buscar filme por ID;
* Criar filme;
* Atualizar filme;
* Remover filme.

O backend será documentado separadamente.

---

## 📌 Próximos passos

Possíveis melhorias futuras:

* [ ] Autenticação de usuários
* [ ] Upload de imagens
* [ ] Paginação do catálogo
* [ ] Ordenação e filtros avançados
* [ ] Testes automatizados
* [ ] Deploy da aplicação

---

## 👨‍💻 Autor

Desenvolvido por **Talles Suares**.

---

## 📄 Licença

Este projeto está sob a licença MIT.
