const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const fs = require('fs');
const multer = require('multer');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Uploaded files (banner images etc.) are served from /uploads
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const BANNERS_DIR = path.join(UPLOADS_DIR, 'banners');
const PARTNERS_DIR = path.join(UPLOADS_DIR, 'partners');
const PRODUCTS_DIR = path.join(UPLOADS_DIR, 'products');
const TESTIMONIALS_DIR = path.join(UPLOADS_DIR, 'testimonials');
const CLASSES_DIR = path.join(UPLOADS_DIR, 'classes');
fs.mkdirSync(BANNERS_DIR, { recursive: true });
fs.mkdirSync(PARTNERS_DIR, { recursive: true });
fs.mkdirSync(PRODUCTS_DIR, { recursive: true });
fs.mkdirSync(TESTIMONIALS_DIR, { recursive: true });
fs.mkdirSync(CLASSES_DIR, { recursive: true });
app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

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
const PRODUCT_IMAGE_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif'
};

const productUpload = multer({
  storage: multer.diskStorage({
    destination: PRODUCTS_DIR,
    filename: (req, file, cb) => {
      const ext = PRODUCT_IMAGE_TYPES[file.mimetype] || path.extname(file.originalname) || '.jpg';
      cb(null, `product-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (PRODUCT_IMAGE_TYPES[file.mimetype] || file.mimetype.startsWith('image/')) {
      return cb(null, true);
    }
    cb(new Error('Only JPG, PNG, WEBP or GIF image files are allowed'));
  }
});

const removeProductImageFile = (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith('/uploads/products/')) return;
  fs.unlink(path.join(PRODUCTS_DIR, path.basename(imageUrl)), () => {});
};

// Upload single product image (form field name: "image")
app.post('/api/products/upload', (req, res) => {
  productUpload.single('image')(req, res, (uploadErr) => {
    if (uploadErr) {
      const msg = uploadErr.code === 'LIMIT_FILE_SIZE' ? 'Product image must be 5 MB or smaller' : uploadErr.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Please choose an image file to upload' });
    }
    const imageUrl = `/uploads/products/${req.file.filename}`;
    res.status(201).json({
      message: 'Product image uploaded successfully',
      image_url: imageUrl
    });
  });
});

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
    res.status(201).json({ id: result.insertId, message: 'Product created', image_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, description, image_url, sort_order, is_active } = req.body;

    // Clean up replaced product image if previously uploaded
    if (image_url) {
      const [old] = await pool.query('SELECT image_url FROM products WHERE id = ?', [id]);
      if (old[0] && old[0].image_url && old[0].image_url !== image_url) {
        removeProductImageFile(old[0].image_url);
      }
    }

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
    const [rows] = await pool.query('SELECT image_url FROM products WHERE id = ?', [id]);
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    if (rows[0] && rows[0].image_url) {
      removeProductImageFile(rows[0].image_url);
    }
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== HERO BANNERS ===================
const BANNER_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
const bannerUpload = multer({
  storage: multer.diskStorage({
    destination: BANNERS_DIR,
    filename: (req, file, cb) => {
      cb(null, `banner-${Date.now()}-${Math.round(Math.random() * 1e6)}${BANNER_TYPES[file.mimetype]}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 10 },
  fileFilter: (req, file, cb) => {
    if (BANNER_TYPES[file.mimetype]) return cb(null, true);
    cb(new Error('Only JPG, PNG or WEBP images are allowed'));
  }
});

// Create the table on startup so existing databases pick it up without re-running init-db
pool.query(`
  CREATE TABLE IF NOT EXISTS hero_banners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    image_url VARCHAR(500) NOT NULL,
    title TEXT,
    subtitle TEXT,
    sort_order INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`).catch((err) => console.error('Could not create hero_banners table:', err.message));

const removeBannerFile = (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith('/uploads/banners/')) return;
  fs.unlink(path.join(BANNERS_DIR, path.basename(imageUrl)), () => {});
};

// ?active=1 returns only banners shown on the website
app.get('/api/hero-banners', async (req, res) => {
  try {
    const where = req.query.active ? 'WHERE is_active = 1' : '';
    const [rows] = await pool.query(`SELECT * FROM hero_banners ${where} ORDER BY sort_order ASC, id ASC`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload one or more banner images (form field name: "images")
app.post('/api/hero-banners', (req, res) => {
  bannerUpload.array('images', 10)(req, res, async (uploadErr) => {
    if (uploadErr) {
      const msg = uploadErr.code === 'LIMIT_FILE_SIZE' ? 'Each image must be 5 MB or smaller' : uploadErr.message;
      return res.status(400).json({ error: msg });
    }
    const files = req.files || [];
    if (files.length === 0) {
      return res.status(400).json({ error: 'Please choose at least one image' });
    }
    try {
      const [[{ maxOrder }]] = await pool.query('SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM hero_banners');
      const created = [];
      for (let i = 0; i < files.length; i++) {
        const imageUrl = `/uploads/banners/${files[i].filename}`;
        const [result] = await pool.query(
          'INSERT INTO hero_banners (image_url, sort_order, is_active) VALUES (?, ?, 1)',
          [imageUrl, maxOrder + i + 1]
        );
        created.push({ id: result.insertId, image_url: imageUrl });
      }
      res.status(201).json({ message: `${created.length} banner(s) uploaded`, banners: created });
    } catch (err) {
      files.forEach((f) => fs.unlink(f.path, () => {}));
      res.status(500).json({ error: err.message });
    }
  });
});

app.put('/api/hero-banners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subtitle, sort_order, is_active } = req.body;
    await pool.query(
      'UPDATE hero_banners SET title = ?, subtitle = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [title || null, subtitle || null, parseInt(sort_order, 10) || 0, is_active ? 1 : 0, id]
    );
    res.json({ message: 'Banner updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/hero-banners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT image_url FROM hero_banners WHERE id = ?', [id]);
    await pool.query('DELETE FROM hero_banners WHERE id = ?', [id]);
    if (rows[0]) removeBannerFile(rows[0].image_url);
    res.json({ message: 'Banner deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =================== PARTNERS ===================
const PARTNER_LOGO_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/gif': '.gif'
};

const partnerUpload = multer({
  storage: multer.diskStorage({
    destination: PARTNERS_DIR,
    filename: (req, file, cb) => {
      const ext = PARTNER_LOGO_TYPES[file.mimetype] || path.extname(file.originalname) || '.png';
      cb(null, `partner-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (PARTNER_LOGO_TYPES[file.mimetype] || file.mimetype.startsWith('image/')) {
      return cb(null, true);
    }
    cb(new Error('Only JPG, PNG, SVG, WEBP or GIF image files are allowed'));
  }
});

const removePartnerLogoFile = (logoUrl) => {
  if (!logoUrl || !logoUrl.startsWith('/uploads/partners/')) return;
  fs.unlink(path.join(PARTNERS_DIR, path.basename(logoUrl)), () => {});
};

// Upload partner logo file (form field name: "logo")
app.post('/api/partners/upload', (req, res) => {
  partnerUpload.single('logo')(req, res, (uploadErr) => {
    if (uploadErr) {
      const msg = uploadErr.code === 'LIMIT_FILE_SIZE' ? 'Logo image must be 5 MB or smaller' : uploadErr.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Please choose an image file to upload' });
    }
    const logoUrl = `/uploads/partners/${req.file.filename}`;
    res.status(201).json({
      message: 'Logo uploaded successfully',
      logo_url: logoUrl
    });
  });
});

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
    res.status(201).json({ id: result.insertId, message: 'Partner created', logo_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, tagline, logo_url, sort_order } = req.body;
    
    // If updating logo, clean up old uploaded logo if replaced
    if (logo_url) {
      const [old] = await pool.query('SELECT logo_url FROM partners WHERE id = ?', [id]);
      if (old[0] && old[0].logo_url && old[0].logo_url !== logo_url) {
        removePartnerLogoFile(old[0].logo_url);
      }
    }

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
    const [rows] = await pool.query('SELECT logo_url FROM partners WHERE id = ?', [id]);
    await pool.query('DELETE FROM partners WHERE id = ?', [id]);
    if (rows[0] && rows[0].logo_url) {
      removePartnerLogoFile(rows[0].logo_url);
    }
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
const TESTIMONIAL_AVATAR_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif'
};

const testimonialUpload = multer({
  storage: multer.diskStorage({
    destination: TESTIMONIALS_DIR,
    filename: (req, file, cb) => {
      const ext = TESTIMONIAL_AVATAR_TYPES[file.mimetype] || path.extname(file.originalname) || '.jpg';
      cb(null, `testimonial-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (TESTIMONIAL_AVATAR_TYPES[file.mimetype] || file.mimetype.startsWith('image/')) {
      return cb(null, true);
    }
    cb(new Error('Only JPG, PNG, WEBP or GIF image files are allowed'));
  }
});

const removeTestimonialAvatarFile = (avatarUrl) => {
  if (!avatarUrl || !avatarUrl.startsWith('/uploads/testimonials/')) return;
  fs.unlink(path.join(TESTIMONIALS_DIR, path.basename(avatarUrl)), () => {});
};

// Upload single testimonial avatar image (form field name: "avatar")
app.post('/api/testimonials/upload', (req, res) => {
  testimonialUpload.single('avatar')(req, res, (uploadErr) => {
    if (uploadErr) {
      const msg = uploadErr.code === 'LIMIT_FILE_SIZE' ? 'Avatar image must be 5 MB or smaller' : uploadErr.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Please choose an image file to upload' });
    }
    const avatarUrl = `/uploads/testimonials/${req.file.filename}`;
    res.status(201).json({
      message: 'Avatar uploaded successfully',
      avatar_url: avatarUrl
    });
  });
});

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
    res.status(201).json({ id: result.insertId, message: 'Testimonial created', avatar_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/testimonials/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation, organization, rating, content, avatar_url, sort_order, is_active } = req.body;

    // Clean up replaced testimonial avatar if previously uploaded
    if (avatar_url) {
      const [old] = await pool.query('SELECT avatar_url FROM testimonials WHERE id = ?', [id]);
      if (old[0] && old[0].avatar_url && old[0].avatar_url !== avatar_url) {
        removeTestimonialAvatarFile(old[0].avatar_url);
      }
    }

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
    const [rows] = await pool.query('SELECT avatar_url FROM testimonials WHERE id = ?', [id]);
    await pool.query('DELETE FROM testimonials WHERE id = ?', [id]);
    if (rows[0] && rows[0].avatar_url) {
      removeTestimonialAvatarFile(rows[0].avatar_url);
    }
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
    const cleanPhone = String(phone || '').trim();
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return res.status(400).json({ error: 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.' });
    }
    const [result] = await pool.query(
      'INSERT INTO inquiries (name, email, phone, company, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, cleanPhone, company || '', message || '']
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

// =================== CLASSES / EXPLORE LEARNING ===================
const CLASS_IMAGE_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif'
};

const classUpload = multer({
  storage: multer.diskStorage({
    destination: CLASSES_DIR,
    filename: (req, file, cb) => {
      const ext = CLASS_IMAGE_TYPES[file.mimetype] || path.extname(file.originalname) || '.jpg';
      cb(null, `class-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (CLASS_IMAGE_TYPES[file.mimetype] || file.mimetype.startsWith('image/')) {
      return cb(null, true);
    }
    cb(new Error('Only JPG, PNG, WEBP or GIF image files are allowed'));
  }
});

const removeClassImageFile = (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith('/uploads/classes/')) return;
  fs.unlink(path.join(CLASSES_DIR, path.basename(imageUrl)), () => {});
};

// Create classes table and seed rich defaults if empty
pool.query(`
  CREATE TABLE IF NOT EXISTS classes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    short_description TEXT,
    description LONGTEXT,
    image_url TEXT,
    duration VARCHAR(100) DEFAULT '4 Weeks',
    level VARCHAR(50) DEFAULT 'Intermediate',
    instructor VARCHAR(255) DEFAULT 'Senior Medical Faculty',
    lessons_count INT DEFAULT 8,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`).then(async () => {
  const [existing] = await pool.query('SELECT COUNT(*) as cnt FROM classes');
  if (existing[0].cnt === 0) {
    const seedClasses = [
      [
        'Advanced Good Distribution Practice (GDP) in Pharma',
        'Pharmaceutical Care',
        'Comprehensive training on GDP standards, cold-chain integrity, quality risk assessment, and global regulatory compliance for pharma supply chains.',
        'This advanced certification program covers Good Distribution Practices (GDP) for pharmaceuticals and medical devices. Learn international regulatory frameworks (WHO, FDA, CDSCO), cold chain logistics management, batch documentation, recall management, and temperature-sensitive storage controls to guarantee medicine safety and compliance across global distribution networks.',
        'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
        '6 Weeks',
        'Professional',
        'Dr. Rajesh Mehta (Pharma Supply Chain Specialist)',
        14,
        1,
        1
      ],
      [
        'Basic Life Support (BLS) & Emergency First Aid',
        'Emergency & Critical Care',
        'Essential hands-on training for healthcare providers and responders in high-performance CPR, AED utilization, and life-threatening emergencies.',
        'Master the critical protocols of adult, child, and infant Cardiopulmonary Resuscitation (CPR), foreign-body airway obstruction relief, AED deployment, and immediate trauma stabilization. Designed according to international resuscitation guidelines for nurses, paramedics, and healthcare professionals.',
        'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        '2 Weeks',
        'All Levels',
        'Dr. Priya Sharma (Emergency Medicine Specialist)',
        8,
        1,
        2
      ],
      [
        'Clinical Pharmacology & Safe Medication Dispensing',
        'Pharmaceutical Care',
        'Deep-dive into drug mechanism of action, therapeutic drug monitoring, adverse drug reactions, and hospital prescription verification protocols.',
        'Equip pharmacists and clinical practitioners with in-depth knowledge of drug pharmacokinetics, pharmacodynamics, toxicities, drug-drug interaction screening, and prescription audit protocols. Ensures patient safety and zero dispensing errors in busy hospital and retail setups.',
        'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80',
        '8 Weeks',
        'Advanced',
        'Prof. K. Venkatesh (Clinical Pharmacologist)',
        18,
        1,
        3
      ],
      [
        'Modern Hospital Infection Prevention & Control (IPC)',
        'Clinical Training',
        'Master hospital-acquired infection surveillance, sterilization science, airborne isolation protocols, and clinical bio-waste management.',
        'A comprehensive training curriculum on infection prevention and control (IPC) standards for hospitals, nursing homes, and clinical laboratories. Features pathogen transmission dynamics, antimicrobial stewardship, sterilization techniques, PPE guidelines, and outbreak response protocols.',
        'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
        '4 Weeks',
        'Intermediate',
        'Dr. Ananya Roy (Infectious Disease Specialist)',
        10,
        1,
        4
      ],
      [
        'Healthcare Operations & Hospital Supply Chain Management',
        'Healthcare Management',
        'Strategic inventory planning, procurement analytics, regulatory documentation, and vendor relationship systems for healthcare facilities.',
        'Learn how leading healthcare institutions streamline logistics, minimize stock-outs of essential medicines, optimize procurement budgets, and deploy inventory management software. Covers demand forecasting, ERP integration, lean healthcare operations, and vendor quality audits.',
        'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
        '5 Weeks',
        'Executive',
        'Vikram Singhania (Healthcare Operations Director)',
        12,
        1,
        5
      ],
      [
        'Diagnostic Laboratory Quality Systems & NABL Standards',
        'Diagnostic & Lab',
        'ISO 15189 and NABL quality control, internal quality audit, sample logistics, and equipment calibration in clinical pathology laboratories.',
        'Understand quality management systems (QMS) tailored to medical testing and diagnostic laboratories. Gain practical expertise in sample collection ethics, calibration curves, internal quality control (IQC), external quality assessment schemes (EQAS), and audit preparedness.',
        'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80',
        '4 Weeks',
        'Intermediate',
        'Dr. Sunita Sen (Pathologist & Quality Auditor)',
        10,
        1,
        6
      ]
    ];

    for (const item of seedClasses) {
      await pool.query(
        `INSERT INTO classes (title, category, short_description, description, image_url, duration, level, instructor, lessons_count, is_active, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        item
      );
    }
    console.log('Seeded initial healthcare classes successfully');
  }
}).catch((err) => console.error('Could not initialize classes table:', err.message));

// Upload class thumbnail image (form field name: "image")
app.post('/api/classes/upload', (req, res) => {
  classUpload.single('image')(req, res, (uploadErr) => {
    if (uploadErr) {
      const msg = uploadErr.code === 'LIMIT_FILE_SIZE' ? 'Class image must be 5 MB or smaller' : uploadErr.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Please choose an image file to upload' });
    }
    const imageUrl = `/uploads/classes/${req.file.filename}`;
    res.status(201).json({
      message: 'Class image uploaded successfully',
      image_url: imageUrl
    });
  });
});

// GET all classes (public or admin)
app.get('/api/classes', async (req, res) => {
  try {
    const { category, active } = req.query;
    let query = 'SELECT * FROM classes WHERE 1=1';
    const params = [];

    if (active === '1') {
      query += ' AND is_active = 1';
    }
    if (category && category !== 'All' && category !== 'All Categories') {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY sort_order ASC, id ASC';
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching classes:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET single class by ID
app.get('/api/classes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM classes WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create class
app.post('/api/classes', async (req, res) => {
  try {
    const {
      title,
      category,
      short_description,
      description,
      image_url,
      duration,
      level,
      instructor,
      lessons_count,
      sort_order,
      is_active
    } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: 'Title and category are required' });
    }

    const [result] = await pool.query(
      `INSERT INTO classes (
        title, category, short_description, description, image_url,
        duration, level, instructor, lessons_count, sort_order, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        category,
        short_description || '',
        description || short_description || '',
        image_url || '',
        duration || '4 Weeks',
        level || 'All Levels',
        instructor || 'Healthcare Faculty',
        parseInt(lessons_count, 10) || 8,
        parseInt(sort_order, 10) || 0,
        is_active !== false ? 1 : 0
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'Class created successfully', image_url });
  } catch (err) {
    console.error('Error creating class:', err);
    res.status(500).json({ error: err.message });
  }
});

// PUT update class
app.put('/api/classes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      category,
      short_description,
      description,
      image_url,
      duration,
      level,
      instructor,
      lessons_count,
      sort_order,
      is_active
    } = req.body;

    // Clean up replaced image if applicable
    if (image_url) {
      const [old] = await pool.query('SELECT image_url FROM classes WHERE id = ?', [id]);
      if (old[0] && old[0].image_url && old[0].image_url !== image_url) {
        removeClassImageFile(old[0].image_url);
      }
    }

    await pool.query(
      `UPDATE classes SET
        title = ?,
        category = ?,
        short_description = ?,
        description = ?,
        image_url = ?,
        duration = ?,
        level = ?,
        instructor = ?,
        lessons_count = ?,
        sort_order = ?,
        is_active = ?
      WHERE id = ?`,
      [
        title,
        category,
        short_description,
        description,
        image_url,
        duration,
        level,
        instructor,
        parseInt(lessons_count, 10) || 8,
        parseInt(sort_order, 10) || 0,
        is_active ? 1 : 0,
        id
      ]
    );

    res.json({ message: 'Class updated successfully' });
  } catch (err) {
    console.error('Error updating class:', err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE class
app.delete('/api/classes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT image_url FROM classes WHERE id = ?', [id]);
    await pool.query('DELETE FROM classes WHERE id = ?', [id]);
    if (rows[0] && rows[0].image_url) {
      removeClassImageFile(rows[0].image_url);
    }
    res.json({ message: 'Class deleted successfully' });
  } catch (err) {
    console.error('Error deleting class:', err);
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
