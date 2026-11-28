import { spawn } from 'node:child_process';

const child = spawn('./node_modules/.bin/next', ['dev', '-p', '3000', '-H', '0.0.0.0'], {
  stdio: 'inherit',
});

process.on('SIGTERM', () => child.kill('SIGTERM'));
process.on('SIGINT', () => child.kill('SIGINT'));
child.on('exit', (code) => process.exit(code ?? 0));
