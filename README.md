# Portfólio Profissional - React

Site portfólio completo desenvolvido em React com tema escuro moderno.

## Estrutura do Projeto

```
portfolio-site/
├── public/
│   └── index.html              # HTML base
├── src/
│   ├── data/
│   │   └── portfolioData.js    # TODOS os dados do portfólio (edite aqui!)
│   ├── components/
│   │   ├── Navbar.js           # Barra de navegação
│   │   ├── Hero.js             # Apresentação principal
│   │   ├── Tecnologias.js      # Barras de progresso de skills
│   │   ├── Projetos.js         # Cards dos projetos
│   │   ├── Experiencia.js      # Timeline de experiência
│   │   ├── Formacao.js         # Formação acadêmica
│   │   ├── Certificacoes.js    # Lista de certificações
│   │   ├── Contato.js          # Formulário + download de currículo
│   │   └── Footer.js           # Rodapé
│   ├── pages/
│   │   ├── Home.js             # Página principal (reúne todos os componentes)
│   │   └── ProjetoDetalhe.js   # Página individual de cada projeto
│   ├── App.js                  # Componente raiz com rotas
│   ├── App.css                 # Estilos globais
│   └── index.js                # Ponto de entrada
└── package.json
```

## Como Usar

### 1. Criar o projeto com Create React App

```bash
npx create-react-app portfolio-site
cd portfolio-site
```

### 2. Instalar dependência adicional (react-router-dom)

```bash
npm install react-router-dom
```

### 3. Substituir os arquivos

Copie os arquivos deste repositório para a pasta `src/` do seu projeto criado.

### 4. Personalizar os dados

Edite o arquivo `src/data/portfolioData.js` e substitua os dados de exemplo pelos seus dados reais.

### 5. Adicionar imagens de projetos

Coloque as imagens dos seus projetos na pasta `public/projetos/` e atualize os caminhos em `portfolioData.js`.

### 6. Adicionar seu currículo

Coloque seu currículo em PDF na pasta `public/` com o nome `curriculo.pdf`.

### 7. Rodar o projeto

```bash
npm start
```

O site abrirá em http://localhost:3000

## Seções Incluídas

| Seção | Descrição |
|-------|-----------|
| Quem Sou | Apresentação pessoal com foto, nome, título e descrição |
| Tecnologias | Barras de progresso com nível de domínio |
| Projetos | Cards com link para página individual de cada projeto |
| Experiência | Timeline com histórico profissional |
| Formação | Cards com cursos e formação acadêmica |
| Certificações | Lista clicável com links para verificação |
| Currículo | Botão para download do PDF |
| Contato | Formulário + links para GitHub e LinkedIn |

## Rotas

| Rota | Página |
|------|--------|
| `/` | Página principal com todas as seções |
| `/projeto/projeto-1` | Página individual do projeto 1 |
| `/projeto/projeto-2` | Página individual do projeto 2 |
| `/projeto/projeto-3` | Página individual do projeto 3 |
| `/projeto/projeto-4` | Página individual do projeto 4 |

## Personalização

Para adicionar um novo projeto, basta adicionar um novo objeto no array `projetos` em `portfolioData.js`. A página individual será criada automaticamente com base no `id` do projeto.

## Tecnologias Usadas

- React 18
- React Router DOM (para navegação entre páginas)
- CSS puro (sem frameworks de estilo)
