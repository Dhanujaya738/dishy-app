const path = require('path');

// ESLint skips dotfiles (e.g. .eslintrc.js) and warns about it, which would fail
// `--max-warnings=0`. So dotfiles are only formatted, never linted.
const isDotfile = file => path.basename(file).startsWith('.');
const quote = files => files.map(file => `"${file}"`).join(' ');

module.exports = {
  '*.{ts,tsx,js}': files => {
    const lintable = files.filter(file => !isDotfile(file));
    const commands = [];
    if (lintable.length > 0) {
      commands.push(`eslint --fix --max-warnings=0 ${quote(lintable)}`);
    }
    commands.push(`prettier --write ${quote(files)}`);
    return commands;
  },
  '*.{json,md,yml,yaml}': files => `prettier --write ${quote(files)}`,
};
