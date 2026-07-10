import pool from './db.js'
import { hashPassword, verifyPassword, generateToken, authMiddleware } from './auth.js'

// 输入消毒：防止存储型XSS
function sanitize(str) {
  if (typeof str !== 'string') return str
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

// 验证行程ID格式
function validateTripId(id) {
  if (!/^\d+$/.test(id)) {
    return false
  }
  return true
}

// ===================== 用户认证 =====================

// 注册
export async function register(req, res) {
  try {
    const { username, password, nickname } = req.body
    if (!username || !password) {
      return res.status(400).json({ code: 400, message: '用户名和密码不能为空' })
    }
    if (typeof username !== 'string' || !/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(username)) {
      return res.status(400).json({ code: 400, message: '用户名只能包含字母、数字、下划线和中文' })
    }
    if (username.length < 2 || username.length > 20) {
      return res.status(400).json({ code: 400, message: '用户名长度2-20个字符' })
    }
    if (typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({ code: 400, message: '密码至少8个字符' })
    }
    if (password.length > 128) {
      return res.status(400).json({ code: 400, message: '密码过长' })
    }

    const passwordHash = await hashPassword(password)

    const result = await pool.query(
      'INSERT INTO users (username, password_hash, nickname) VALUES ($1, $2, $3) RETURNING id, username, nickname, created_at',
      [sanitize(username), passwordHash, sanitize(nickname || username)]
    )

    const user = result.rows[0]
    const token = generateToken(user)

    res.json({
      code: 200,
      data: {
        id: user.id,
        username: user.username,
        nickname: user.nickname,
        createdAt: user.created_at,
        token
      }
    })
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ code: 400, message: '用户名已存在' })
    }
    console.error('[Auth] 注册错误:', err.message)
    res.status(500).json({ code: 500, message: '注册失败' })
  }
}

// 登录
export async function login(req, res) {
  try {
    const { username, password } = req.body
    if (!username || !password) {
      return res.status(400).json({ code: 400, message: '用户名和密码不能为空' })
    }

    const result = await pool.query(
      'SELECT id, username, nickname, password_hash, last_login, created_at FROM users WHERE username = $1',
      [username]
    )

    const user = result.rows[0]
    if (!user) {
      return res.status(400).json({ code: 400, message: '用户名或密码错误' })
    }

    const valid = await verifyPassword(password, user.password_hash)
    if (!valid) {
      return res.status(400).json({ code: 400, message: '用户名或密码错误' })
    }

    // 更新最后登录时间
    await pool.query('UPDATE users SET last_login = NOW() WHERE id = $1', [user.id])

    const token = generateToken(user)

    res.json({
      code: 200,
      data: {
        id: user.id,
        username: user.username,
        nickname: user.nickname,
        createdAt: user.created_at,
        token
      }
    })
  } catch (err) {
    console.error('[Auth] 登录错误:', err.message)
    res.status(500).json({ code: 500, message: '登录失败' })
  }
}

// 获取当前用户信息（需认证）
export async function getProfile(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, username, nickname, avatar, departure_city, created_at, last_login FROM users WHERE id = $1',
      [req.user.id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ code: 404, message: '用户不存在' })
    }
    const row = result.rows[0]
    res.json({
      code: 200,
      data: {
        id: row.id,
        username: row.username,
        nickname: row.nickname,
        avatar: row.avatar,
        departureCity: row.departure_city,
        createdAt: row.created_at,
        lastLogin: row.last_login
      }
    })
  } catch (err) {
    console.error('[Auth] 获取用户信息错误:', err.message)
    res.status(500).json({ code: 500, message: '获取用户信息失败' })
  }
}

// 更新用户信息（需认证）
export async function updateProfile(req, res) {
  try {
    const { nickname, avatar, departureCity } = req.body

    // 输入验证
    if (nickname !== undefined && nickname !== null) {
      if (typeof nickname !== 'string' || nickname.length > 50) {
        return res.status(400).json({ code: 400, message: '昵称最长50个字符' })
      }
    }
    if (avatar !== undefined && avatar !== null) {
      if (typeof avatar !== 'string' || avatar.length > 500) {
        return res.status(400).json({ code: 400, message: '头像URL过长' })
      }
      if (avatar && !/^https?:\/\/.+/.test(avatar)) {
        return res.status(400).json({ code: 400, message: '头像URL格式不正确' })
      }
    }
    if (departureCity !== undefined && departureCity !== null) {
      if (typeof departureCity !== 'string' || departureCity.length > 50) {
        return res.status(400).json({ code: 400, message: '出发城市最长50个字符' })
      }
    }

    await pool.query(
      'UPDATE users SET nickname = COALESCE($1, nickname), avatar = COALESCE($2, avatar), departure_city = COALESCE($3, departure_city) WHERE id = $4',
      [nickname ? sanitize(nickname) : null, avatar || null, departureCity ? sanitize(departureCity) : null, req.user.id]
    )
    res.json({ code: 200, message: '更新成功' })
  } catch (err) {
    console.error('[Auth] 更新用户信息错误:', err.message)
    res.status(500).json({ code: 500, message: '更新失败' })
  }
}

// ===================== 行程管理 =====================

// 保存行程（需认证）——每次生成新行程都新建记录
export async function saveTrip(req, res) {
  try {
    const { planData, planParams, title } = req.body
    if (!planData) {
      return res.status(400).json({ code: 400, message: '行程数据不能为空' })
    }

    // 限制行程数据大小（不超过 1MB）
    const planDataJson = JSON.stringify(planData)
    if (planDataJson.length > 1024 * 1024) {
      return res.status(413).json({ code: 413, message: '行程数据过大，请简化后重试' })
    }

    // 标题长度限制
    const safeTitle = title ? sanitize(title.slice(0, 200)) : null

    const result = await pool.query(
      `INSERT INTO trips (user_id, plan_data, plan_params, title)
       VALUES ($1, $2, $3, $4)
       RETURNING id, title, created_at, updated_at`,
      [req.user.id, planDataJson, JSON.stringify(planParams || {}), safeTitle]
    )

    res.json({
      code: 200,
      data: {
        id: result.rows[0].id,
        title: result.rows[0].title,
        created_at: result.rows[0].created_at,
        updated_at: result.rows[0].updated_at
      }
    })
  } catch (err) {
    console.error('[Trip] 保存行程错误:', err.message)
    res.status(500).json({ code: 500, message: '保存行程失败' })
  }
}

// 更新行程（需认证）
export async function updateTrip(req, res) {
  try {
    const { id } = req.params
    if (!validateTripId(id)) {
      return res.status(400).json({ code: 400, message: '无效的行程ID' })
    }
    const { planData, planParams, title } = req.body

    // 验证行程属于当前用户
    const existing = await pool.query('SELECT id FROM trips WHERE id = $1 AND user_id = $2', [id, req.user.id])
    if (existing.rows.length === 0) {
      return res.status(404).json({ code: 404, message: '行程不存在' })
    }

    await pool.query(
      `UPDATE trips SET
        plan_data = COALESCE($1, plan_data),
        plan_params = COALESCE($2, plan_params),
        title = COALESCE($3, title),
        updated_at = NOW()
       WHERE id = $4 AND user_id = $5`,
      [planData ? JSON.stringify(planData) : null, planParams ? JSON.stringify(planParams) : null, title ? sanitize(title.slice(0, 200)) : null, id, req.user.id]
    )

    res.json({ code: 200, message: '更新成功' })
  } catch (err) {
    console.error('[Trip] 更新行程错误:', err.message)
    res.status(500).json({ code: 500, message: '更新行程失败' })
  }
}

// 获取行程列表（需认证）
export async function getTrips(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, title, plan_params, created_at, updated_at,
              plan_data->'params'->>'departure' as departure,
              plan_data->'params'->>'destination' as destination,
              plan_data->'params'->>'budget' as budget,
              plan_data->'params'->>'days' as days
       FROM trips
       WHERE user_id = $1
       ORDER BY updated_at DESC
       LIMIT 20`,
      [req.user.id]
    )

    res.json({ code: 200, data: result.rows })
  } catch (err) {
    console.error('[Trip] 获取行程列表错误:', err.message)
    res.status(500).json({ code: 500, message: '获取行程列表失败' })
  }
}

// 获取单个行程详情（需认证）
export async function getTripDetail(req, res) {
  try {
    const { id } = req.params
    if (!validateTripId(id)) {
      return res.status(400).json({ code: 400, message: '无效的行程ID' })
    }
    const result = await pool.query(
      'SELECT id, title, plan_data, plan_params, created_at, updated_at FROM trips WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ code: 404, message: '行程不存在' })
    }
    const row = result.rows[0]
    res.json({
      code: 200,
      data: {
        id: row.id,
        title: row.title,
        planData: row.plan_data,
        planParams: row.plan_params,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      }
    })
  } catch (err) {
    console.error('[Trip] 获取行程详情错误:', err.message)
    res.status(500).json({ code: 500, message: '获取行程详情失败' })
  }
}

// 删除行程（需认证）
export async function deleteTrip(req, res) {
  try {
    const { id } = req.params
    if (!validateTripId(id)) {
      return res.status(400).json({ code: 400, message: '无效的行程ID' })
    }
    const result = await pool.query('DELETE FROM trips WHERE id = $1 AND user_id = $2 RETURNING id', [id, req.user.id])
    if (result.rows.length === 0) {
      return res.status(404).json({ code: 404, message: '行程不存在' })
    }
    res.json({ code: 200, message: '删除成功' })
  } catch (err) {
    console.error('[Trip] 删除行程错误:', err.message)
    res.status(500).json({ code: 500, message: '删除行程失败' })
  }
}
