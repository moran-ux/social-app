import { spawn } from 'node:child_process';
import path from 'node:path';
const root = process.cwd();
const home = path.join(root, '__spring_canvas__', 'home');
const port = process.env.PORT || '8081';
const child = spawn(path.join(root, 'node_modules', '.bin', 'expo'), ['start', '--web', '--port', port, '--no-dev', '--minify'], {
  stdio: 'inherit',
  env: { ...process.env, HOME: home, EXPO_NO_TELEMETRY: '1', EXPO_OFFLINE: '1', EXPO_NO_GIT_STATUS: '1', EXPO_NO_DOCTOR: '1', CI: '1' },
});
child.on('exit', (c) => process.exit(c ?? 1));
