import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'

const app = express()
const PORT = 3001
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

app.use(cors({ origin: true }))
app.use(express.json())

// 内存存储用户（生产环境请使用数据库）
const users = new Map()

function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ message: '未提供认证信息' })
  }
  const token = auth.slice(7)
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    const user = users.get(payload.id)
    if (!user) return res.status(401).json({ message: '用户不存在' })
    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: '认证无效或已过期' })
  }
}

// 注册
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body
    if (!username?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: '请填写用户名、邮箱和密码' })
    }
    const emailLower = email.trim().toLowerCase()
    const existing = [...users.values()].find((u) => u.email === emailLower)
    if (existing) {
      return res.status(400).json({ message: '该邮箱已被注册' })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: '密码至少 6 位' })
    }
    const id = randomUUID()
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = {
      id,
      username: username.trim(),
      email: emailLower,
      passwordHash: hashedPassword,
      createdAt: new Date().toISOString(),
    }
    users.set(id, user)
    const token = createToken(user)
    res.status(201).json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: '注册失败' })
  }
})

// 登录
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email?.trim() || !password) {
      return res.status(400).json({ message: '请填写邮箱和密码' })
    }
    const emailLower = email.trim().toLowerCase()
    const user = [...users.values()].find((u) => u.email === emailLower)
    if (!user) {
      return res.status(401).json({ message: '邮箱或密码错误' })
    }
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) {
      return res.status(401).json({ message: '邮箱或密码错误' })
    }
    const token = createToken(user)
    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: '登录失败' })
  }
})

// 获取当前用户
app.get('/api/auth/me', authMiddleware, (req, res) => {
  const u = req.user
  res.json({
    user: {
      id: u.id,
      username: u.username,
      email: u.email,
      createdAt: u.createdAt,
    },
  })
})

app.listen(PORT, () => {
  console.log(`API 服务已启动: http://localhost:${PORT}`)
})
