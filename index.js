#!/usr/bin/env node

const { Command } = require('commander');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const chalk = require('chalk');
const Conf = require('conf');

const program = new Command();
const config = new Conf({ projectName: 'git-aliases-manager' });

const GIT_ALIASES_FILE = path.join(os.homedir(), '.git-aliases-sync');

function loadAliases() {
  const gitconfigPath = path.join(os.homedir(), '.gitconfig');
  if (!fs.existsSync(gitconfigPath)) {
    return {};
  }

  const content = fs.readFileSync(gitconfigPath, 'utf8');
  const aliases = {};
  let inAliasSection = false;

  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (trimmed === '[alias]') {
      inAliasSection = true;
      continue;
    }
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      inAliasSection = false;
      continue;
    }
    if (inAliasSection && trimmed.includes('=')) {
      const [key, ...valueParts] = trimmed.split('=');
      aliases[key.trim()] = valueParts.join('=').trim();
    }
  }
  return aliases;
}

function saveAlias(name, value) {
  const gitconfigPath = path.join(os.homedir(), '.gitconfig');
  let content = '';
  if (fs.existsSync(gitconfigPath)) {
    content = fs.readFileSync(gitconfigPath, 'utf8');
  }

  const aliasRegex = /\[alias\]\s*\n([\s\S]*?)(?=\n\[|$)/;
  const match = content.match(aliasRegex);

  if (match) {
    const existingAlias = new RegExp(`^\\s*${name}\\s*=`, 'm');
    if (existingAlias.test(match[1])) {
      content = content.replace(
        new RegExp(`(\\[alias\\][\\s\\S]*?)${name}\\s*=.*$`, 'm'),
        `$1${name} = ${value}`
      );
    } else {
      content = content.replace(
        '[alias]',
        `[alias]\n\t${name} = ${value}`
      );
    }
  } else {
    content += `\n[alias]\n\t${name} = ${value}\n`;
  }

  fs.writeFileSync(gitconfigPath, content);
}

function removeAlias(name) {
  const gitconfigPath = path.join(os.homedir(), '.gitconfig');
  if (!fs.existsSync(gitconfigPath)) {
    return false;
  }

  let content = fs.readFileSync(gitconfigPath, 'utf8');
  const regex = new RegExp(`\\n?\\s*${name}\\s*=.*\\n?`, 'm');
  if (regex.test(content)) {
    content = content.replace(regex, '\n');
    fs.writeFileSync(gitconfigPath, content);
    return true;
  }
  return false;
}

program
  .name('git-alias')
  .description('Manage, sync, and share git aliases across machines')
  .version('1.0.0');

program
  .command('list')
  .alias('ls')
  .description('List all git aliases')
  .action(() => {
    const aliases = loadAliases();
    const entries = Object.entries(aliases);

    if (entries.length === 0) {
      console.log(chalk.yellow('No git aliases found.'));
      return;
    }

    console.log(chalk.bold.cyan('\n📦 Your Git Aliases:\n'));
    const maxLen = Math.max(...entries.map(([k]) => k.length));

    for (const [name, value] of entries) {
      console.log(
        `  ${chalk.green(name.padEnd(maxLen + 2))} ${chalk.gray('=')} ${chalk.white(value)}`
      );
    }
    console.log();
  });

program
  .command('add <name> <value>')
  .description('Add a new git alias')
  .action((name, value) => {
    saveAlias(name, value);
    console.log(chalk.green(`✓ Alias '${name}' added successfully!`));
  });

program
  .command('remove <name>')
  .alias('rm')
  .description('Remove a git alias')
  .action((name) => {
    if (removeAlias(name)) {
      console.log(chalk.green(`✓ Alias '${name}' removed successfully!`));
    } else {
      console.log(chalk.red(`✗ Alias '${name}' not found.`));
    }
  });

program
  .command('export')
  .description('Export all aliases to a JSON file')
  .option('-o, --output <path>', 'Output file path', GIT_ALIASES_FILE)
  .action((options) => {
    const aliases = loadAliases();
    fs.writeFileSync(options.output, JSON.stringify(aliases, null, 2));
    console.log(chalk.green(`✓ Aliases exported to ${options.output}`));
  });

program
  .command('import')
  .description('Import aliases from a JSON file')
  .option('-i, --input <path>', 'Input file path', GIT_ALIASES_FILE)
  .action((options) => {
    if (!fs.existsSync(options.input)) {
      console.log(chalk.red(`✗ File not found: ${options.input}`));
      return;
    }

    const data = JSON.parse(fs.readFileSync(options.input, 'utf8'));
    let count = 0;

    for (const [name, value] of Object.entries(data)) {
      saveAlias(name, value);
      count++;
    }

    console.log(chalk.green(`✓ Imported ${count} aliases successfully!`));
  });

program
  .command('sync')
  .description('Sync aliases with remote file (export + import merge)')
  .option('-f, --force', 'Overwrite local aliases with remote', false)
  .action((options) => {
    if (!fs.existsSync(GIT_ALIASES_FILE)) {
      console.log(chalk.yellow('No sync file found. Exporting current aliases...'));
      program.parseAsync(['node', 'git-alias', 'export']);
      return;
    }

    const remoteAliases = JSON.parse(fs.readFileSync(GIT_ALIASES_FILE, 'utf8'));
    const localAliases = loadAliases();
    let added = 0;
    let updated = 0;

    for (const [name, value] of Object.entries(remoteAliases)) {
      if (options.force || !localAliases[name]) {
        saveAlias(name, value);
        added++;
      } else if (localAliases[name] !== value) {
        saveAlias(name, value);
        updated++;
      }
    }

    console.log(chalk.green(`✓ Sync complete: ${added} added, ${updated} updated`));
  });

program
  .command('search <query>')
  .description('Search aliases by name or value')
  .action((query) => {
    const aliases = loadAliases();
    const results = Object.entries(aliases).filter(
      ([name, value]) =>
        name.toLowerCase().includes(query.toLowerCase()) ||
        value.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length === 0) {
      console.log(chalk.yellow(`No aliases matching '${query}' found.`));
      return;
    }

    console.log(chalk.bold.cyan(`\n🔍 Search results for '${query}':\n`));
    for (const [name, value] of results) {
      console.log(`  ${chalk.green(name)} = ${chalk.white(value)}`);
    }
    console.log();
  });

program
  .command('info')
  .description('Show alias manager info and config location')
  .action(() => {
    console.log(chalk.bold.cyan('\nℹ️  Git Aliases Manager Info\n'));
    console.log(`  Config file: ${chalk.white(path.join(os.homedir(), '.gitconfig'))}`);
    console.log(`  Sync file:   ${chalk.white(GIT_ALIASES_FILE)}`);
    console.log(`  Total aliases: ${chalk.white(Object.keys(loadAliases()).length)}`);
    console.log();
  });

program.parse();
