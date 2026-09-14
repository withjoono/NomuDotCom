#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const expected = {
  account: 'sws12q@gmail.com',
  projectName: 'NomuDotCom',
  projectId: 'nomudotcom-795d0',
  projectNumber: '97902798386',
}

try {
  const lock = JSON.parse(readFileSync(new URL('../cloud-project.lock.json', import.meta.url), 'utf8'))
  for (const [key, value] of Object.entries(expected)) {
    if (lock[key] !== value) throw new Error('Cloud identity lock mismatch')
  }
  // Fixed arguments only; never depend on or change the global account/project.
  const args = ['projects', 'describe', expected.projectId,
    '--account=' + expected.account, '--project=' + expected.projectId,
    '--format=json(projectId,projectNumber,name,lifecycleState)', '--quiet']
  const result = process.platform === 'win32'
    ? spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', '& gcloud ' + args.map(arg => "'" + arg + "'").join(' ') + '; exit $LASTEXITCODE'], { encoding: 'utf8', timeout: 60000, windowsHide: true })
    : spawnSync('gcloud', args, { encoding: 'utf8', timeout: 60000 })
  if (result.error || result.status !== 0) throw new Error('Cannot verify project access with the dedicated account. Check its gcloud login; do not substitute another account.')
  const actual = JSON.parse(result.stdout)
  if (actual.projectId !== expected.projectId || String(actual.projectNumber) !== expected.projectNumber || actual.name !== expected.projectName || actual.lifecycleState !== 'ACTIVE') {
    throw new Error('Cloud project identity or active state mismatch')
  }
  console.log('Cloud identity verified: ' + expected.account + ' / ' + expected.projectName + ' / ' + expected.projectId + ' / ' + expected.projectNumber)
} catch (error) {
  console.error('Deployment blocked: ' + error.message)
  process.exit(1)
}
