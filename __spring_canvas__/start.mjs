import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
const home = path.resolve('__spring_canvas__/home')
mkdirSync(home, { recursive: true })
const port = process.env.PORT || '8081'
const child = spawn(process.execPath, ['node_modules/expo/bin/cli', 'start', '--web', '--port', port], {
  stdio: 'inherit',
  env: { ...process.env, HOME: home, XDG_CONFIG_HOME: home, EXPO_NO_TELEMETRY: '1', EXPO_OFFLINE: '1', CI: '1', EXPO_NO_GIT_STATUS: '1' },
})
child.on('exit', (c) => process.exit(c ?? 1))
