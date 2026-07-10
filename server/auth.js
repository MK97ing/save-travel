import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) {
  console.error('[SECURITY] JWT_SECRET 环境变量未设置，服务拒绝启动')
  process.exit(1)
}
const JWT_EXPIRES_IN = '24h'

// 密码哈希（12轮，OWASP推荐）
export async function hashPassword(password) {
  return bcrypt.hash(password, 12)
}

// 密码验证
export async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash)
}

// 生成JWT
export function generateToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  )
}

// 验证JWT，返回 decoded 或 null
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch {
    return null
  }
}

// Express 中间件：验证请求中的 Authorization header
export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ code: 401, message: '未登录' })
  }
  const token = authHeader.slice(7)
  const decoded = verifyToken(token)
  if (!decoded) {
    return res.status(401).json({ code: 401, message: '登录已过期，请重新登录' })
  }
  req.user = decoded
  next()
}
