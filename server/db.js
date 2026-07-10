import pg from 'pg'

const { Pool } = pg

// Neon PostgreSQL 连接池
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes('neon.tech')
    ? { rejectUnauthorized: true }
    : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
})

// 连接池异常监听
pool.on('error', (err) => {
  console.error('[DB] 连接池异常:', err.message)
})

// 脱敏日志中的连接串
function safeError(err) {
  const msg = err.message || ''
  return msg.replace(/\/\/[^:]+:[^@]+@/, '//***:***@')
}

// 测试连接
export async function testConnection() {
  try {
    const res = await pool.query('SELECT NOW() as now')
    console.log(`[DB] Neon PostgreSQL 连接成功: ${res.rows[0].now}`)
    return true
  } catch (err) {
    console.error('[DB] Neon PostgreSQL 连接失败:', safeError(err))
    return false
  }
}

// 初始化数据库表
export async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      nickname VARCHAR(50),
      avatar VARCHAR(500),
      departure_city VARCHAR(50),
      created_at TIMESTAMP DEFAULT NOW(),
      last_login TIMESTAMP
    )
  `)

  // 兼容已有表：自动添加 departure_city 列
  try {
    await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS departure_city VARCHAR(50)`)
  } catch { /* 列已存在则忽略 */ }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS trips (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      plan_data JSONB NOT NULL,
      plan_params JSONB,
      title VARCHAR(200),
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `)

  // 索引
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_trips_user_id ON trips(user_id)`)
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_users_username ON users(username)`)

  console.log('[DB] 数据库表初始化完成')
}

export default pool
