#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs'
const project = 'nomudotcom-795d0'
const account = 'sws12q@gmail.com'
const errors = []
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
try {
  const lock = JSON.parse(read('cloud-project.lock.json'))
  if (lock.account !== account || lock.projectId !== project || lock.projectNumber !== '97902798386' || lock.projectName !== 'NomuDotCom' || lock.backendId !== 'nomudotcom' || lock.region !== 'asia-east1') errors.push('Cloud project identity lock mismatch')
  if (JSON.parse(read('.firebaserc')).projects?.default !== project) errors.push('Firebase default project mismatch')
  const config = JSON.parse(read('firebase.json'))
  if (config.apphosting?.backendId !== 'nomudotcom') errors.push('App Hosting backend mismatch')
  if (!config.apphosting?.ignore?.includes('.env*')) errors.push('Secret files must be excluded from source deployment')
  const yaml = read('apphosting.yaml')
  if (!/variable: FIREBASE_PROJECT_ID\s+value: nomudotcom-795d0/.test(yaml)) errors.push('Runtime project mismatch')
  const scripts = JSON.parse(read('package.json')).scripts
  for (const name of ['deploy', 'deploy:rules']) {
    if (!scripts[name]?.includes('--account ' + account + ' --project ' + project)) errors.push(name + ': explicit account/project required')
    if (!scripts[name]?.startsWith('npm run verify:project && npm run verify:cloud && ')) errors.push(name + ': local and cloud verification required before deployment')
  }
  for (const file of ['app.yaml.example', '.gcloudignore', 'public/geobuk-logo.png']) {
    if (existsSync(new URL('../' + file, import.meta.url))) errors.push('Obsolete file remains: ' + file)
  }
} catch { errors.push('Could not read deployment configuration') }
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('Local deployment settings verified: ' + account + ' / ' + project)
console.log('This check does not verify CLI authentication or API key ownership. Cloud commands must specify the account and project.')
