# 🔧 Git Aliases Manager

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> 🚀 A powerful CLI tool to manage, sync, and share your git aliases across multiple machines.

## 📋 Description

Git Aliases Manager lets you take control of your git workflow by providing a seamless way to manage all your git aliases from the command line. Never lose your carefully crafted aliases when switching machines again!

## ✨ Features

- 📦 **List** - View all your current git aliases in a clean format
- ➕ **Add** - Create new aliases with a simple command
- ❌ **Remove** - Delete aliases you no longer need
- 💾 **Export** - Save all aliases to a portable JSON file
- 📥 **Import** - Load aliases from a JSON file
- 🔄 **Sync** - Merge aliases between machines effortlessly
- 🔍 **Search** - Find aliases by name or command pattern
- ℹ️ **Info** - View configuration details

## 🛠️ Technologies

- Node.js
- [Commander.js](https://github.com/tj/commander.js) - CLI framework
- [Chalk](https://github.com/chalk/chalk) - Terminal string styling
- [Conf](https://github.com/sindresorhus/conf) - Config store

## 📥 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/git-aliases-manager.git

# Navigate to the project
cd git-aliases-manager

# Install dependencies
npm install

# Link globally (optional)
npm link
```

## 🚀 Usage

```bash
# List all aliases
git-alias list

# Add a new alias
git-alias add co "checkout"
git-alias add lg "log --oneline --graph --decorate"

# Remove an alias
git-alias rm co

# Export aliases to file
git-alias export

# Import aliases from file
git-alias import

# Sync with remote file
git-alias sync

# Search aliases
git-alias search checkout

# Show info
git-alias info
```

## 📁 Project Structure

```
git-aliases-manager/
├── index.js        # Main CLI logic
├── package.json    # Dependencies
├── LICENSE         # MIT License
└── README.md       # This file
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

---

Made with ❤️ by [Nyox](https://github.com/yourusername)
