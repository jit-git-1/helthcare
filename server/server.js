const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// =================== SITE SETTINGS ===================
app.get('/api/site-settings', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM site_settings LIMIT 1');
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Settings not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Error fetching settings:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/site-settings', async (req, res) => {
  try {
    const {
      company_name,
      company_subtitle,
      logo_url,
      contact_email,
      contact_phone,
      address,
      hero_title,
      hero_subtitle,
      hero_btn_text,
      hero_image_url,
      about_title,
      about_subtitle,
      about_description,
      about_btn_text,
      about_image_url,
      why_choose_title,
      why_choose_subtitle,
      cta_text,
      cta_btn_text
    } = req.body;

    const [rows] = await pool.query('SELECT id FROM site_settings LIMIT 1');
    if (rows.length === 0) {
      await pool.query(
        `INSERT INTO site_settings (
          company_name, company_subtitle, logo_url, contact_email, contact_phone, address,
          hero_title, hero_subtitle, hero_btn_text, hero_image_url,
          about_title, about_subtitle, about_description, about_btn_text, about_image_url,
          why_choose_title, why_choose_subtitle, cta_text, cta_btn_text
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          company_name, company_subtitle, logo_url, contact_email, contact_phone, address,
          hero_title, hero_subtitle, hero_btn_text, hero_image_url,
          about_title, about_subtitle, about_description, about_btn_text, about_image_url,
          why_choose_title, why_choose_subtitle, cta_text, cta_btn_text
        ]
      );
    } else {
      await pool.query(
        `UPDATE site_settings SET
          company_name = ?, company_subtitle = ?, logo_url = ?, contact_email = ?, contact_phone = ?, address = ?,
          hero_title = ?, hero_subtitle = ?, hero_btn_text = ?, hero_image_url = ?,
          about_title = ?, about_subtitle = ?, about_description = ?, about_btn_text = ?, about_image_url = ?,
          why_choose_title = ?, why_choose_subtitle = ?, cta_text = ?, cta_btn_text = ?
        WHERE id = ?`,
        [
          company_name, company_subtitle, logo_url, contact_email, contact_phone, address,
          hero_title, hero_subtitle, hero_btn_text, hero_image_url,
          about_title, about_subtitle, about_description, about_btn_text, about_image_url,
          why_choose_title, why_choose_subtitle, cta_text, cta_btn_text,
          rows[0].id
        ]
      );
    }

    const [updated] = await pool.query('SELECT * FROM site_settings LIMIT 1');
    res.json({ message: 'Settings updated successfully', data: updated[0] });
  } catch (err) {
    console.error('Error updating settings:', err);
    res.status(500).json({ error: err.message });
  }
});

// =================== PRODUCTS ===================
app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY sort_order ASC, id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, category, description, image_url, sort_order, is_active } = req.body;
    const [result] = await pool.query(
      'INSERT INTO products (name, category, description, image_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [name, category || '', description || '', image_url || '', sort_order || 0, is_active !== false]
    );
    res.status(201).json({ id: result.insertId, message: 'Product created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, description, image_url, sort_order, is_active } = req.body;
    await pool.query(
      'UPDATE products SET name = ?, category = ?, description = ?, image_url = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [name, category, description, image_url, sort_order, is_active, id]
    );
    res.json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== PARTNERS ===================
app.get('/api/partners', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM partners ORDER BY sort_order ASC, id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/partners', async (req, res) => {
  try {
    const { name, tagline, logo_url, sort_order } = req.body;
    const [result] = await pool.query(
      'INSERT INTO partners (name, tagline, logo_url, sort_order) VALUES (?, ?, ?, ?)',
      [name, tagline || '', logo_url || '', sort_order || 0]
    );
    res.status(201).json({ id: result.insertId, message: 'Partner created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, tagline, logo_url, sort_order } = req.body;
    await pool.query(
      'UPDATE partners SET name = ?, tagline = ?, logo_url = ?, sort_order = ? WHERE id = ?',
      [name, tagline, logo_url, sort_order, id]
    );
    res.json({ message: 'Partner updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM partners WHERE id = ?', [id]);
    res.json({ message: 'Partner deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== SERVICES ===================
app.get('/api/services', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM services ORDER BY sort_order ASC, id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/services', async (req, res) => {
  try {
    const { title, description, icon_name, sort_order } = req.body;
    const [result] = await pool.query(
      'INSERT INTO services (title, description, icon_name, sort_order) VALUES (?, ?, ?, ?)',
      [title, description || '', icon_name || 'Package', sort_order || 0]
    );
    res.status(201).json({ id: result.insertId, message: 'Service created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/services/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon_name, sort_order } = req.body;
    await pool.query(
      'UPDATE services SET title = ?, description = ?, icon_name = ?, sort_order = ? WHERE id = ?',
      [title, description, icon_name, sort_order, id]
    );
    res.json({ message: 'Service updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/services/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM services WHERE id = ?', [id]);
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== INQUIRIES ===================
app.get('/api/inquiries', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== TESTIMONIALS ===================
app.get('/api/testimonials', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/testimonials', async (req, res) => {
  try {
    const { name, designation, organization, rating, content, avatar_url, sort_order, is_active } = req.body;
    const [result] = await pool.query(
      'INSERT INTO testimonials (name, designation, organization, rating, content, avatar_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, designation, organization || '', rating || 5, content, avatar_url || '', sort_order || 0, is_active !== false]
    );
    res.status(201).json({ id: result.insertId, message: 'Testimonial created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/testimonials/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation, organization, rating, content, avatar_url, sort_order, is_active } = req.body;
    await pool.query(
      'UPDATE testimonials SET name = ?, designation = ?, organization = ?, rating = ?, content = ?, avatar_url = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [name, designation, organization, rating, content, avatar_url, sort_order, is_active, id]
    );
    res.json({ message: 'Testimonial updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/testimonials/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM testimonials WHERE id = ?', [id]);
    res.json({ message: 'Testimonial deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO inquiries (name, email, phone, company, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || '', company || '', message || '']
    );
    res.status(201).json({ id: result.insertId, message: 'Inquiry submitted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/inquiries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await pool.query('UPDATE inquiries SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Inquiry status updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/inquiries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM inquiries WHERE id = ?', [id]);
    res.json({ message: 'Inquiry deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== NEWSLETTER ===================
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    await pool.query(
      `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id INT PRIMARY KEY AUTO_INCREMENT,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
    );
    await pool.query(
      'INSERT INTO newsletter_subscribers (email) VALUES (?) ON DUPLICATE KEY UPDATE email=email',
      [email]
    );
    res.json({ message: 'Subscribed to newsletter successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== AUTH ===================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const [rows] = await pool.query(
      'SELECT id, username, name, role FROM admin_users WHERE username = ? AND password = ?',
      [username, password]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    res.json({
      message: 'Login successful',
      user: rows[0],
      token: 'admin-token-' + rows[0].id + '-' + Date.now()
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update server package.json start script
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
