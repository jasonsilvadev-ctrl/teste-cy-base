# Projeto Base - Cypress

Este é um projeto base para testes automatizados utilizando o **Cypress**.

## O que eu fiz

A base do projeto é do professor. Eu fiz:

- os testes de Intercept, com respostas e erros simulados: `cypress/e2e/teste-intercept.cy.js`
- os testes de App Actions, com login por comando e por API: `cypress/e2e/teste-app-actions.cy.js`

## 🧩 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (recomenda-se a versão **LTS**)
- [Git](https://git-scm.com/)

## 🚀 Passos para rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/jasonsilvadev-ctrl/teste-cy-base.git
```

### 2. Entrar na pasta do projeto

```bash
cd teste-cy-base
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Rodar o Cypress (modo interativo)

```bash
npx cypress open
```

### 5. Rodar os testes (modo headless)

```bash
npx cypress run
```
