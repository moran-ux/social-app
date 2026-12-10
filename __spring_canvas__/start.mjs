import { spawn } from 'node:child_process';
import path from 'node:path';
const cwd = process.cwd();
const env = { ...process.env, HOME: path.join(cwd, '__spring_canvas__', 'home'), EXPO_NO_TELEMETRY: '1', EXPO_OFFLINE: '1', CI: '1', EXPO_NO_GIT_STATUS: '1' };
const child = spawn(process.execPath, [path.join(cwd, 'node_modules/expo/bin/cli'), 'start', '--web', '--port', process.env.PORT || '8081', '--host', 'localhost', '--no-dev', '--minify'], { stdio: 'inherit', env, cwd });
child.on('exit', (c) => process.exit(c ?? 1));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
