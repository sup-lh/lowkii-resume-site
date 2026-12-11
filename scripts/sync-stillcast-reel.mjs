#!/usr/bin/env node
/**
 * StillCast -> DogeCloud OSS (`exonflow-image`) -> `src/data/fdeReel.ts` 1-Command Sync
 *
 * Usage:
 *   node scripts/sync-stillcast-reel.mjs           # incremental sync (skips unchanged size)
 *   node scripts/sync-stillcast-reel.mjs --force   # re-upload all files
 *   node scripts/sync-stillcast-reel.mjs --dry-run # inspect detected films only
 */

import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const WEB_ROOT = path.resolve(__dirname, '..')
const STILLCAST_DIR = path.join(os.homedir(), 'Documents', '05_社媒视频')
const FALLBACK_ENV_FILE = path.join(os.homedir(), 'Projects', 'products', 'dify-image', '.env')

const DOGE_SPACE = 'exonflow-image'
const CDN_ORIGIN = 'https://cdn.exonflow.com'
const PREFIX = 'fde-reel'

const FORCE = process.argv.includes('--force')
const DRY_RUN = process.argv.includes('--dry-run')

function loadDogeCredentials() {
  let ak = process.env.DOGECLOUD_ACCESS_KEY
  let sk = process.env.DOGECLOUD_SECRET_KEY
  if ((!ak || !sk) && fs.existsSync(FALLBACK_ENV_FILE)) {
    const raw = fs.readFileSync(FALLBACK_ENV_FILE, 'utf8')
    for (const line of raw.split('\n')) {
      const t = line.trim()
      if (!t || t.startsWith('#') || !t.includes('=')) continue
      const idx = t.indexOf('=')
      const k = t.slice(0, idx).trim()
      const v = t.slice(idx + 1).trim()
      if (k === 'DOGECLOUD_ACCESS_KEY' && !ak) ak = v
      if (k === 'DOGECLOUD_SECRET_KEY' && !sk) sk = v
    }
  }
  if (!ak || !sk) {
    throw new Error('Missing DOGECLOUD_ACCESS_KEY / DOGECLOUD_SECRET_KEY')
  }
  return { ak, sk }
}

async function fetchDogeTmpToken(ak, sk) {
  const apiPath = '/auth/tmp_token.json'
  const body = JSON.stringify({
    channel: 'OSS_FULL',
    scopes: [`${DOGE_SPACE}:${PREFIX}/*`],
  })
  const sign = crypto.createHmac('sha1', sk).update(`${apiPath}\n${body}`).digest('hex')
  const res = await fetch(`https://api.dogecloud.com${apiPath}`, {
    method: 'POST',
    headers: {
      Authorization: `TOKEN ${ak}:${sign}`,
      'Content-Type': 'application/json',
    },
    body,
  })
  const json = await res.json()
  if (json.code !== 200) {
    throw new Error(`DogeCloud tmp_token failed: ${json.msg || JSON.stringify(json)}`)
  }
  return json.data
}

function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex')
}

function hmac(key, msg) {
  return crypto.createHmac('sha256', key).update(msg).digest()
}

function encodeS3Path(key) {
  return key
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/')
}

async function s3Request({ method, endpointHost, key, creds, body, contentType, cacheControl }) {
  const url = new URL(`${endpointHost}/${encodeS3Path(key)}`)
  const now = new Date()
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '')
  const dateStamp = amzDate.slice(0, 8)
  const region = 'ap-guangzhou'
  const service = 's3'

  const payloadHash = body ? sha256Hex(body) : sha256Hex('')
  const headers = {
    host: url.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
    'x-amz-security-token': creds.sessionToken,
  }
  if (contentType) headers['content-type'] = contentType
  if (cacheControl) headers['cache-control'] = cacheControl

  const sortedKeys = Object.keys(headers).sort()
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headers[k]}\n`).join('')
  const signedHeaders = sortedKeys.join(';')
  const canonicalRequest = [
    method,
    url.pathname,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n')

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n')

  const kDate = hmac(`AWS4${creds.secretAccessKey}`, dateStamp)
  const kRegion = hmac(kDate, region)
  const kService = hmac(kRegion, service)
  const kSigning = hmac(kService, 'aws4_request')
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex')

  const fetchHeaders = { ...headers }
  delete fetchHeaders.host
  fetchHeaders.Authorization = `AWS4-HMAC-SHA256 Credential=${creds.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`

  return fetch(url.toString(), {
    method,
    headers: fetchHeaders,
    body,
  })
}

async function uploadIfNeeded({ endpointHost, key, localPath, creds, contentType }) {
  const stat = fs.statSync(localPath)
  if (!FORCE) {
    const head = await s3Request({ method: 'HEAD', endpointHost, key, creds })
    if (head.ok && Number(head.headers.get('content-length')) === stat.size) {
      console.log(`  [skip] ${key} (${(stat.size / 1024 / 1024).toFixed(2)} MB already synced)`)
      return
    }
  }
  const buf = fs.readFileSync(localPath)
  const put = await s3Request({
    method: 'PUT',
    endpointHost,
    key,
    creds,
    body: buf,
    contentType,
    cacheControl: 'public, max-age=31536000, immutable',
  })
  if (!put.ok) {
    const errText = await put.text()
    throw new Error(`Upload failed (${put.status}) for ${key}: ${errText.slice(0, 300)}`)
  }
  console.log(`  [uploaded] ${key} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`)
}

function probeVideo(filePath) {
  try {
    const raw = execFileSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-select_streams',
        'v:0',
        '-show_entries',
        'stream=width,height',
        '-show_entries',
        'format=duration,size',
        '-of',
        'json',
        filePath,
      ],
      { encoding: 'utf8' },
    )
    const parsed = JSON.parse(raw)
    const stream = parsed.streams?.[0] || {}
    const format = parsed.format || {}
    return {
      width: Number(stream.width) || 1080,
      height: Number(stream.height) || 1920,
      durationSec: Math.round(Number(format.duration) || 40),
      sizeMb: Number(((Number(format.size) || 0) / 1024 / 1024).toFixed(1)),
    }
  } catch {
    const stat = fs.statSync(filePath)
    return {
      width: 1080,
      height: 1920,
      durationSec: 40,
      sizeMb: Number((stat.size / 1024 / 1024).toFixed(1)),
    }
  }
}

const SLUG_MAP = {
  '2026-12-11_达人寄样履约与爆款拆解闭环': 'creator-sampling-loop',
  '2026-12-11_自动竞品分析流水线': 'competitor-analysis-pipeline',
  '2026-12-11_IT工单自助闭环与知识塔': 'it-ticket-knowledge-tower',
  '2026-12-11_跨境电商邮箱自动归档成册': 'crossborder-email-archiver',
  '2026-12-11_对标视频防串品拆解流水线': 'benchmark-video-teardown',
  '2026-12-10_全球用户反馈闭环': 'global-feedback-loop',
  '2026-12-10_跨境选品决策流水线': 'product-selection-pipeline',
  '2026-12-10_发票报销自动闭环': 'invoice-reimbursement-loop',
  '2026-12-08_经营决策工作台_作品集短片': 'decision-workbench',
  '2026-12-07_海外增长工作台_作品集短片': 'overseas-growth-workbench',
}

function slugifyFolder(folderName) {
  if (SLUG_MAP[folderName]) return SLUG_MAP[folderName]
  const ascii = folderName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  if (ascii.length >= 6) return ascii
  return `reel-${crypto.createHash('md5').update(folderName).digest('hex').slice(0, 8)}`
}

async function main() {
  if (!fs.existsSync(STILLCAST_DIR)) {
    throw new Error(`StillCast archive folder not found: ${STILLCAST_DIR}`)
  }

  const dirs = fs
    .readdirSync(STILLCAST_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d{4}-\d{2}-\d{2}_/.test(d.name))
    .map((d) => d.name)
    .sort()
    .reverse()

  const discovered = []
  for (const dirName of dirs) {
    const fullDir = path.join(STILLCAST_DIR, dirName)
    const finishDir = path.join(fullDir, '成片')
    if (!fs.existsSync(finishDir)) continue
    const files = fs.readdirSync(finishDir)
    const mp4 =
      files.find((f) => f.endsWith('_带字幕.mp4')) || files.find((f) => f.endsWith('.mp4'))
    if (!mp4) continue
    const coverVertical = files.find((f) => f === '封面.jpg')
    const coverLandscape = files.find((f) => f === '封面_横版.jpg') || coverVertical
    const slug = slugifyFolder(dirName)
    const meta = probeVideo(path.join(finishDir, mp4))

    discovered.push({
      dirName,
      slug,
      date: dirName.slice(0, 10),
      mp4Local: path.join(finishDir, mp4),
      coverLocal: coverVertical ? path.join(finishDir, coverVertical) : null,
      landscapeLocal: coverLandscape ? path.join(finishDir, coverLandscape) : null,
      videoUrl: `${CDN_ORIGIN}/${PREFIX}/${slug}/film.mp4`,
      coverUrl: `${CDN_ORIGIN}/${PREFIX}/${slug}/cover.jpg`,
      landscapeCoverUrl: `${CDN_ORIGIN}/${PREFIX}/${slug}/poster.jpg`,
      ...meta,
    })
  }

  console.log(`Found ${discovered.length} StillCast video(s):`)
  for (const item of discovered) {
    console.log(
      `  • ${item.slug} (${item.date}, ${item.width}x${item.height}, ${item.durationSec}s, ${item.sizeMb} MB)`,
    )
  }

  if (DRY_RUN) return

  const { ak, sk } = loadDogeCredentials()
  const tokenData = await fetchDogeTmpToken(ak, sk)
  const bucketInfo = tokenData.Buckets[0]
  const creds = tokenData.Credentials
  console.log(`\nUploading to DogeCloud OSS (${bucketInfo.name} -> ${CDN_ORIGIN}/${PREFIX}/)...`)

  for (const item of discovered) {
    await uploadIfNeeded({
      endpointHost: bucketInfo.s3EndpointHost,
      key: `${PREFIX}/${item.slug}/film.mp4`,
      localPath: item.mp4Local,
      creds,
      contentType: 'video/mp4',
    })
    if (item.coverLocal) {
      await uploadIfNeeded({
        endpointHost: bucketInfo.s3EndpointHost,
        key: `${PREFIX}/${item.slug}/cover.jpg`,
        localPath: item.coverLocal,
        creds,
        contentType: 'image/jpeg',
      })
    }
    if (item.landscapeLocal) {
      await uploadIfNeeded({
        endpointHost: bucketInfo.s3EndpointHost,
        key: `${PREFIX}/${item.slug}/poster.jpg`,
        localPath: item.landscapeLocal,
        creds,
        contentType: 'image/jpeg',
      })
    }
  }

  const manifestPath = path.join(WEB_ROOT, 'src', 'data', 'fdeReelManifest.json')
  fs.writeFileSync(
    manifestPath,
    JSON.stringify(
      {
        syncedAt: new Date().toISOString(),
        cdnOrigin: CDN_ORIGIN,
        space: DOGE_SPACE,
        items: discovered.map(({ dirName, slug, date, videoUrl, coverUrl, landscapeCoverUrl, width, height, durationSec, sizeMb }) => ({
          id: slug,
          sourceDir: dirName,
          date,
          videoUrl,
          coverUrl,
          landscapeCoverUrl,
          width,
          height,
          durationSec,
          sizeMb,
        })),
      },
      null,
      2,
    ) + '\n',
  )
  console.log(`\nWrote manifest: ${manifestPath}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
