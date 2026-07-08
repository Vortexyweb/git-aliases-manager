# 🎯 Git Aliases Manager | Gerenciador de Aliases do Git

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

## 🚀 O que é o Git Aliases Manager?
Ferramenta CLI poderosa para gerenciar, sincronizar e compartilhar seus aliases do Git entre múltiplos computadores. Nunca mais perda seus aliases cuidadosamente criados ao trocar de máquina!

## ⚡ Funcionalidades Principais
- **Listar** — Visualize todos os seus aliases de Git atuais em um formato limpo
- **Adicionar** — Crie novos aliases com um comando simples
- **Remover** — Delete aliases que você não utiliza mais
- **Exportar** — Salve todos os aliases em um arquivo JSON portátil
- **Importar** — Carregue aliases a partir de um arquivo JSON
- **Sincronizar** — Mescle aliases entre máquinas de forma effortless
- **Buscar** — Encontre aliases por nome ou padrão de comando
- **Informações** — Visualize os detalhes da configuração

## 🛠️ Tecnologias Utilizadas
- **Node.js** — Ambiente de execução
- [Commander.js](https://github.com/tj/commander.js) — Framework de CLI
- [Chalk](https://github.com/chalk/chalk) — Estilização de strings no terminal
- [Conf](https://github.com/sindresorhus/conf) — Armazenamento de configurações

## 📦 Como Usar

```bash
# Listar todos os aliases
git-alias list

# Adicionar um novo alias
git-alias add co "checkout"
git-alias add lg "log --oneline --graph --decorate"

# Remover um alias
git-alias rm co

# Exportar aliases para arquivo
git-alias export

# Importar aliases de arquivo
git-alias import

# Sincronizar com arquivo remoto
git-alias sync

# Buscar aliases
git-alias search checkout

# Exibir informações
git-alias info
```

## 🔧 Como Instalar e Rodar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/yourusername/git-aliases-manager.git
```

2. Navegue até o projeto e instale as dependências:
```bash
cd git-aliases-manager
npm install
```

3. (Opcional) Instale globalmente:
```bash
npm link
```

## 📁 Estrutura do Projeto

```
git-aliases-manager/
├── index.js        # Lógica principal do CLI
├── package.json    # Dependências
├── LICENSE         # Licença MIT
└── README.md       # Este arquivo
```

## 👤 Autor

[Nyox](https://github.com/yourusername) — Desenvolvedor apaixonado por ferramentas de produtividade para desenvolvedores.

## 📄 Licença

Este projeto está licenciado sob a Licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
