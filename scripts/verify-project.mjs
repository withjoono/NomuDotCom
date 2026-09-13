#!/usr/bin/env node
/**
 * 계정·프로젝트 격리 점검
 *
 * 노무닷컴은 전용 Google 계정의 프로젝트(nomudotcom-795d0) 하나만 사용합니다.
 * 다른 프로젝트(노무톡 등)가 활성화된 상태에서 실수로 배포하는 것을 막습니다.
 *
 *   npm run verify:project      # 점검만
 *   npm run deploy              # 점검 통과 시에만 배포
 */
import { execSync } from "node:child_process"
import { readFileSync, existsSync } from "node:fs"

const EXPECTED = "nomudotcom-795d0"
const problems = []
const notes = []

function run(cmd) {
  try {
    return execSync(cmd, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()
  } catch {
    return null
  }
}

// 1) .firebaserc 의 default 프로젝트
if (existsSync(".firebaserc")) {
  try {
    const rc = JSON.parse(readFileSync(".firebaserc", "utf8"))
    const def = rc?.projects?.default
    if (def !== EXPECTED) {
      problems.push(`.firebaserc 의 default 프로젝트가 "${def}" 입니다. (기대값: ${EXPECTED})`)
    } else {
      notes.push(`.firebaserc default = ${def}`)
    }
  } catch {
    problems.push(".firebaserc 를 읽을 수 없습니다.")
  }
} else {
  problems.push(".firebaserc 가 없습니다. `firebase use " + EXPECTED + "` 를 실행하세요.")
}

// 2) apphosting.yaml 안의 프로젝트 ID
if (existsSync("apphosting.yaml")) {
  const yaml = readFileSync("apphosting.yaml", "utf8")
  const others = [...yaml.matchAll(/[a-z0-9-]+-[0-9a-z]{4,6}\b/g)]
    .map((m) => m[0])
    .filter((id) => id !== EXPECTED && /^[a-z][a-z0-9-]{5,}$/.test(id))
  if (others.length > 0) {
    problems.push(`apphosting.yaml 에 다른 프로젝트로 보이는 값이 있습니다: ${[...new Set(others)].join(", ")}`)
  }
}

// 3) 현재 활성화된 gcloud 프로젝트 / 계정
const gcloudProject = run("gcloud config get-value project")
if (gcloudProject && gcloudProject !== "(unset)") {
  if (gcloudProject !== EXPECTED) {
    problems.push(
      `현재 gcloud 활성 프로젝트가 "${gcloudProject}" 입니다. ` +
        `\`gcloud config set project ${EXPECTED}\` 로 바꾸세요.`,
    )
  } else {
    notes.push(`gcloud project = ${gcloudProject}`)
  }
}

const gcloudAccount = run("gcloud config get-value account")
if (gcloudAccount && gcloudAccount !== "(unset)") {
  notes.push(`gcloud 계정 = ${gcloudAccount}  ← 노무닷컴 전용 계정이 맞는지 확인하세요`)
}

// 4) 소스에 다른 프로젝트 ID 가 섞여 있는지
const scanTargets = ["apphosting.yaml", "firebase.json", ".env.example", "docs/DEPLOY.md"]
for (const file of scanTargets) {
  if (!existsSync(file)) continue
  const text = readFileSync(file, "utf8")
  if (/nomutalk-\d*[a-z0-9]+|appspot\.com/.test(text)) {
    problems.push(`${file} 에 다른 계정/프로젝트 참조가 남아 있습니다.`)
  }
}

console.log("\n[계정 격리 점검] 기대 프로젝트: " + EXPECTED)
for (const n of notes) console.log("  ✓ " + n)

if (problems.length > 0) {
  console.error("\n✖ 배포를 중단합니다. 아래를 먼저 정리하세요:\n")
  for (const p of problems) console.error("  - " + p)
  console.error("")
  process.exit(1)
}

console.log("\n✓ 다른 프로젝트와 섞인 흔적이 없습니다.\n")
