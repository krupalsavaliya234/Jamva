const quote = (files) => files.map((file) => `"${file}"`).join(' ');

const excludeLockfiles = (files) =>
  files.filter((file) => !file.replace(/\\/g, '/').endsWith('package-lock.json'));

export default {
  'frontend/**/*.{js,jsx}': (files) => [
    `node frontend/node_modules/eslint/bin/eslint.js -c frontend/eslint.config.js ${quote(files)}`,
    `node node_modules/prettier/bin/prettier.cjs --check ${quote(files)}`,
  ],
  'backend/**/*.js': (files) => [
    `node backend/node_modules/eslint/bin/eslint.js -c backend/eslint.config.js ${quote(files)}`,
    `node node_modules/prettier/bin/prettier.cjs --check ${quote(files)}`,
  ],
  '**/*.{json,md,yml,yaml,mjs}': (files) => {
    const filtered = excludeLockfiles(files);
    if (filtered.length === 0) return [];
    return [`node node_modules/prettier/bin/prettier.cjs --check ${quote(filtered)}`];
  },
};
