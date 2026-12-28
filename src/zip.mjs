import { promises as fs } from 'node:fs'
import zlib from 'node:zlib'

const LOCAL_FILE_HEADER_SIG = 0x04034b50
const CENTRAL_DIR_HEADER_SIG = 0x02014b50
const EOCD_SIG = 0x06054b50
const UTF8_FLAG = 0x0800
const METHOD_STORE = 0
const METHOD_DEFLATE = 8

let CRC_TABLE = null
function crc32Fallback(buf) {
  if (!CRC_TABLE) {
    CRC_TABLE = new Uint32Array(256)
    for (let i = 0; i < 256; i += 1) {
      let c = i
      for (let k = 0; k < 8; k += 1) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1)
      }
      CRC_TABLE[i] = c >>> 0
    }
  }
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

export function crc32(buf) {
  if (typeof zlib.crc32 === 'function') {
    return zlib.crc32(buf) >>> 0
  }
  return crc32Fallback(buf)
}

function toDosTimeDate(date) {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date()
  const year = Math.max(1980, Math.min(2107, d.getFullYear()))
  const dosDate = ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()
  const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2)
  return { dosTime, dosDate }
}

export function normalizeZipEntryName(rawName) {
  const normalized = String(rawName ?? '').replace(/\\/g, '/').replace(/^\/+/, '')
  if (!normalized || normalized.includes('\0')) {
    throw new Error(`非法归档路径：${rawName}`)
  }
  if (/^[a-zA-Z]:/.test(normalized)) {
    throw new Error(`归档路径不能包含盘符：${rawName}`)
  }
  const segments = normalized.split('/').filter((s) => s.length > 0)
  if (!segments.length || segments.some((s) => s === '.' || s === '..')) {
    throw new Error(`归档路径包含非法目录跳转：${rawName}`)
  }
  return segments.join('/')
}

function writeChunk(writable, buf) {
  return new Promise((resolve, reject) => {
    const onError = (err) => {
      cleanup()
      reject(err)
    }
    const cleanup = () => {
      writable.off?.('error', onError)
    }
    writable.once?.('error', onError)
    if (writable.write(buf)) {
      cleanup()
      resolve()
    } else {
      writable.once('drain', () => {
        cleanup()
        resolve()
      })
    }
  })
}

/**
 * Stream a valid ZIP archive (UTF-8 filenames, CRC32, Deflate/Store) directly
 * into a Node.js Writable stream (such as an HTTP response).
 *
 * Each entry is either:
 *   { name: string, data: Buffer | string, mtime?: Date }
 * or:
 *   { name: string, filePath: string, mtime?: Date }
 */
export async function writeZipStream(writable, entries) {
  const records = []
  let offset = 0

  for (const entry of entries) {
    const cleanName = normalizeZipEntryName(entry.name)
    const nameBuf = Buffer.from(cleanName, 'utf8')
    let raw
    let mtime = entry.mtime
    if (entry.filePath) {
      const stat = await fs.stat(entry.filePath)
      mtime = mtime ?? stat.mtime
      raw = await fs.readFile(entry.filePath)
    } else {
      raw = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(String(entry.data ?? ''), 'utf8')
    }

    const crc = crc32(raw)
    let method = METHOD_STORE
    let body = raw
    if (raw.length > 64) {
      const deflated = zlib.deflateRawSync(raw, { level: 6 })
      if (deflated.length < raw.length) {
        method = METHOD_DEFLATE
        body = deflated
      }
    }

    const { dosTime, dosDate } = toDosTimeDate(mtime)
    const localHeader = Buffer.alloc(30)
    localHeader.writeUInt32LE(LOCAL_FILE_HEADER_SIG, 0)
    localHeader.writeUInt16LE(20, 4) // version needed (2.0)
    localHeader.writeUInt16LE(UTF8_FLAG, 6)
    localHeader.writeUInt16LE(method, 8)
    localHeader.writeUInt16LE(dosTime, 10)
    localHeader.writeUInt16LE(dosDate, 12)
    localHeader.writeUInt32LE(crc, 14)
    localHeader.writeUInt32LE(body.length >>> 0, 18)
    localHeader.writeUInt32LE(raw.length >>> 0, 22)
    localHeader.writeUInt16LE(nameBuf.length, 26)
    localHeader.writeUInt16LE(0, 28) // extra length

    records.push({
      nameBuf,
      method,
      dosTime,
      dosDate,
      crc,
      compressedSize: body.length >>> 0,
      uncompressedSize: raw.length >>> 0,
      localHeaderOffset: offset >>> 0,
    })

    await writeChunk(writable, localHeader)
    await writeChunk(writable, nameBuf)
    if (body.length > 0) await writeChunk(writable, body)
    offset += localHeader.length + nameBuf.length + body.length
  }

  const centralDirOffset = offset >>> 0
  let centralDirSize = 0
  for (const rec of records) {
    const cd = Buffer.alloc(46)
    cd.writeUInt32LE(CENTRAL_DIR_HEADER_SIG, 0)
    cd.writeUInt16LE(0x0314, 4) // version made by: Unix, 2.0
    cd.writeUInt16LE(20, 6) // version needed
    cd.writeUInt16LE(UTF8_FLAG, 8)
    cd.writeUInt16LE(rec.method, 10)
    cd.writeUInt16LE(rec.dosTime, 12)
    cd.writeUInt16LE(rec.dosDate, 14)
    cd.writeUInt32LE(rec.crc, 16)
    cd.writeUInt32LE(rec.compressedSize, 20)
    cd.writeUInt32LE(rec.uncompressedSize, 24)
    cd.writeUInt16LE(rec.nameBuf.length, 28)
    cd.writeUInt16LE(0, 30) // extra length
    cd.writeUInt16LE(0, 32) // comment length
    cd.writeUInt16LE(0, 34) // disk number
    cd.writeUInt16LE(0, 36) // internal file attrs
    cd.writeUInt32LE((0o100644 << 16) >>> 0, 38) // external file attrs
    cd.writeUInt32LE(rec.localHeaderOffset, 42)

    await writeChunk(writable, cd)
    await writeChunk(writable, rec.nameBuf)
    centralDirSize += cd.length + rec.nameBuf.length
  }

  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(EOCD_SIG, 0)
  eocd.writeUInt16LE(0, 4) // disk number
  eocd.writeUInt16LE(0, 6) // start disk
  eocd.writeUInt16LE(records.length & 0xffff, 8)
  eocd.writeUInt16LE(records.length & 0xffff, 10)
  eocd.writeUInt32LE(centralDirSize >>> 0, 12)
  eocd.writeUInt32LE(centralDirOffset >>> 0, 16)
  eocd.writeUInt16LE(0, 20) // comment length
  await writeChunk(writable, eocd)

  return { entryCount: records.length, totalBytes: offset + centralDirSize + eocd.length }
}

export async function createZipBuffer(entries) {
  const chunks = []
  const sink = {
    write(buf) {
      chunks.push(Buffer.from(buf))
      return true
    },
    once() {},
    off() {},
  }
  await writeZipStream(sink, entries)
  return Buffer.concat(chunks)
}

/**
 * Parse and validate a ZIP archive Buffer with CRC32 verification and strict
 * zip-slip / symlink / zip-bomb protection.
 */
export function readZipBuffer(buf, {
  maxEntries = 20_000,
  maxTotalBytes = 1024 * 1024 * 1024, // 1 GB uncompressed cap
} = {}) {
  if (!Buffer.isBuffer(buf) || buf.length < 22) {
    throw new Error('文件不是有效的 ZIP 归档（体积过小或已损坏）')
  }

  // Locate End of Central Directory (EOCD) scanning backwards
  const minEocd = Math.max(0, buf.length - 65557)
  let eocdOffset = -1
  for (let i = buf.length - 22; i >= minEocd; i -= 1) {
    if (buf.readUInt32LE(i) === EOCD_SIG) {
      const commentLen = buf.readUInt16LE(i + 20)
      if (i + 22 + commentLen === buf.length) {
        eocdOffset = i
        break
      }
    }
  }
  if (eocdOffset < 0) {
    throw new Error('无法定位 ZIP 中央目录结束标记，文件可能不是标准 ZIP 归档')
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10)
  const centralDirSize = buf.readUInt32LE(eocdOffset + 12)
  const centralDirOffset = buf.readUInt32LE(eocdOffset + 16)

  if (totalEntries > maxEntries) {
    throw new Error(`ZIP 文件数量过多（${totalEntries} > ${maxEntries}），已拒绝导入`)
  }
  if (centralDirOffset + centralDirSize > eocdOffset) {
    throw new Error('ZIP 中央目录边界损坏')
  }

  const entries = []
  let ptr = centralDirOffset
  let totalUncompressed = 0

  for (let idx = 0; idx < totalEntries; idx += 1) {
    if (ptr + 46 > centralDirOffset + centralDirSize) {
      throw new Error('ZIP 中央目录记录截断')
    }
    if (buf.readUInt32LE(ptr) !== CENTRAL_DIR_HEADER_SIG) {
      throw new Error('ZIP 中央目录签名无效')
    }
    const method = buf.readUInt16LE(ptr + 10)
    const expectedCrc = buf.readUInt32LE(ptr + 16)
    const compressedSize = buf.readUInt32LE(ptr + 20)
    const uncompressedSize = buf.readUInt32LE(ptr + 24)
    const nameLen = buf.readUInt16LE(ptr + 28)
    const extraLen = buf.readUInt16LE(ptr + 30)
    const commentLen = buf.readUInt16LE(ptr + 32)
    const externalAttrs = buf.readUInt32LE(ptr + 38)
    const localHeaderOffset = buf.readUInt32LE(ptr + 42)

    const rawName = buf.subarray(ptr + 46, ptr + 46 + nameLen).toString('utf8')
    ptr += 46 + nameLen + extraLen + commentLen

    // Reject Unix symlinks
    const unixMode = (externalAttrs >>> 16) & 0o170000
    if (unixMode === 0o120000) {
      throw new Error(`ZIP 包含不安全的符号链接条目：${rawName}`)
    }

    // Skip explicit directory entries
    if (rawName.endsWith('/')) continue

    const name = normalizeZipEntryName(rawName)

    if (localHeaderOffset + 30 > buf.length || buf.readUInt32LE(localHeaderOffset) !== LOCAL_FILE_HEADER_SIG) {
      throw new Error(`ZIP 本地文件头损坏：${name}`)
    }
    const localNameLen = buf.readUInt16LE(localHeaderOffset + 26)
    const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28)
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen
    const dataEnd = dataStart + compressedSize
    if (dataEnd > buf.length) {
      throw new Error(`ZIP 文件数据截断：${name}`)
    }

    totalUncompressed += uncompressedSize
    if (totalUncompressed > maxTotalBytes) {
      throw new Error('ZIP 解压后体积超过安全上限（1 GB），已拒绝导入')
    }

    const compressed = buf.subarray(dataStart, dataEnd)
    let data
    if (method === METHOD_STORE) {
      data = Buffer.from(compressed)
    } else if (method === METHOD_DEFLATE) {
      data = zlib.inflateRawSync(compressed)
    } else {
      throw new Error(`不支持的 ZIP 压缩算法 (${method})：${name}`)
    }

    if (data.length !== uncompressedSize) {
      throw new Error(`ZIP 条目解压长度不匹配：${name}`)
    }
    if (crc32(data) !== expectedCrc) {
      throw new Error(`ZIP 条目 CRC32 校验失败（文件可能损坏）：${name}`)
    }

    entries.push({ name, data })
  }

  return entries
}
