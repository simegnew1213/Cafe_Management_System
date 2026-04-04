import express from 'express';
import { Pool } from 'pg';
import bcrypt from 'bcryptjs';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'cafe_management',
  password: 'Dagi@12',
  port: 5432,
});

console.log('🐘 Connecting to PostgreSQL database...');

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection error:', err);
  } else {
    console.log('✅ Connected to PostgreSQL database at:', res.rows[0].now);
  }
});

// Create users table if it doesn't exist
const createUsersTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        student_id VARCHAR(50),
        balance DECIMAL(10,2) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    
    await pool.query(createTableQuery);
    console.log('✅ Users table is ready');
  } catch (error) {
    console.error('❌ Error creating users table:', error);
  }
};

createUsersTable();

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role, studentId } = req.body;
    
    console.log('📝 Received registration data:', { name, email, password: password ? '***' : 'undefined', role, studentId });
    console.log(`🔄 Registering user: ${email}`);
    
    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }
    
    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );
    
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    // Generate user ID
    const userId = Date.now().toString();
    
    // Insert new user
    const insertQuery = `
      INSERT INTO users (id, name, email, password_hash, role, student_id, balance)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, name, email, role, student_id, balance, created_at;
    `;
    
    const values = [
      userId,
      name,
      email,
      passwordHash,
      role,
      studentId || null,
      role === 'STUDENT' ? 1000 : 0
    ];
    
    const result = await pool.query(insertQuery, values);
    const newUser = result.rows[0];
    
    console.log(`✅ User registered successfully: ${email}`);
    res.json({ 
      success: true, 
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        studentId: newUser.student_id,
        balance: newUser.balance
      }
    });
    
  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log(`🔄 Authenticating user: ${email}`);
    
    // Find user by email
    const result = await pool.query(
      'SELECT id, name, email, password_hash, role, student_id, balance FROM users WHERE email = $1',
      [email]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const user = result.rows[0];
    
    // Verify password
    const validPassword = await bcrypt.compare(password, user.password_hash);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    console.log(`✅ User authenticated successfully: ${email}`);
    res.json({ 
      success: true, 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        studentId: user.student_id,
        balance: user.balance
      }
    });
    
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role, student_id, balance, created_at FROM users ORDER BY created_at DESC'
    );
    res.json({ users: result.rows });
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints:`);
  console.log(`   POST /api/register - Register new user`);
  console.log(`   POST /api/login - User login`);
  console.log(`   GET /api/users - Get all users`);
});
