const pool = require('./db');

async function initDatabase() {
  try {
    console.log('Connecting to database and initializing schema...');

    // 1. Site Settings Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        company_name VARCHAR(255) NOT NULL DEFAULT 'EDUNEXTG HEALTHCARE PVT. LTD.',
        company_subtitle VARCHAR(255) DEFAULT 'Pharmaceutical Distribution & Healthcare Solutions',
        logo_url TEXT,
        contact_email VARCHAR(255) DEFAULT 'contact@edunextghealthcare.com',
        contact_phone VARCHAR(255) DEFAULT '+91 98765 43210',
        address TEXT,
        hero_title TEXT,
        hero_subtitle TEXT,
        hero_btn_text VARCHAR(100) DEFAULT 'Explore More',
        hero_image_url TEXT,
        about_title VARCHAR(255) DEFAULT 'About Us',
        about_subtitle VARCHAR(255) DEFAULT 'Committed to Better Healthcare',
        about_description TEXT,
        about_btn_text VARCHAR(100) DEFAULT 'Know More',
        about_image_url TEXT,
        why_choose_title VARCHAR(255) DEFAULT 'Why Choose Us?',
        why_choose_subtitle TEXT,
        cta_text TEXT,
        cta_btn_text VARCHAR(100) DEFAULT 'Contact Us',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 2. Products Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        description TEXT,
        image_url TEXT,
        is_active BOOLEAN DEFAULT TRUE,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 3. Partners Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS hero_banners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        image_url VARCHAR(500) NOT NULL,
        title TEXT,
        subtitle TEXT,
        sort_order INT DEFAULT 0,
        is_active TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS partners (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        tagline VARCHAR(255) DEFAULT '',
        logo_url TEXT,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 4. Services Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS services (
        id INT PRIMARY KEY AUTO_INCREMENT,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        icon_name VARCHAR(100) DEFAULT 'Package',
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 5. Inquiries Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        company VARCHAR(255),
        message TEXT,
        status ENUM('new', 'contacted', 'resolved') DEFAULT 'new',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 6. Admin Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100) DEFAULT 'Administrator',
        role VARCHAR(50) DEFAULT 'admin',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 7. Testimonials Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        designation VARCHAR(255) NOT NULL,
        organization VARCHAR(255) DEFAULT '',
        rating INT DEFAULT 5,
        content TEXT NOT NULL,
        avatar_url TEXT,
        sort_order INT DEFAULT 0,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Check if site_settings has data
    const [settings] = await pool.query('SELECT COUNT(*) as cnt FROM site_settings');
    if (settings[0].cnt === 0) {
      console.log('Seeding initial site_settings...');
      await pool.query(`
        INSERT INTO site_settings (
          company_name,
          company_subtitle,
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
        ) VALUES (
          'EDUNEXTG HEALTHCARE PVT. LTD.',
          'Pharmaceutical Distribution & Healthcare Solutions',
          'info@edunextghealthcare.com',
          '+91 98765 43210',
          '123 Healthcare Boulevard, Medical Tech Park, Kolkata, WB, India',
          'Delivering Better Health Through Reliable Medicine Distribution',
          'Your Trusted Partner in Pharmaceutical Distribution & Healthcare Solutions',
          'Explore More',
          '/pharmacy-shelf.jpg',
          'About Us',
          'Committed to Better Healthcare',
          'We are a leading pharmaceutical distribution company dedicated to ensuring timely and reliable supply of high quality medicines across the country. With a strong distribution network and trusted partnerships, we strive to support healthcare providers and patients alike.',
          'Know More',
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
          'Why Choose Us?',
          'Trusted Quality, Reliable Supply & Dedicated Support.',
          'Let\\'s Connect for a Healthier Tomorrow. Reach Out to Us for Business Enquiries and Support.',
          'Contact Us'
        )
      `);
    }

    // Check if products has data
    const [prodCount] = await pool.query('SELECT COUNT(*) as cnt FROM products');
    if (prodCount[0].cnt === 0) {
      console.log('Seeding initial products from mockup...');
      const initialProducts = [
        {
          name: 'Tablets & Capsules',
          category: 'Oral Solids',
          description: 'Comprehensive range of antibiotic, cardiovascular, pain relief and general health tablets and capsules.',
          image_url: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=500&q=80',
          sort_order: 1
        },
        {
          name: 'Injections',
          category: 'Parenterals',
          description: 'Sterile vials and ampoules meeting top clinical standards for critical and routine therapies.',
          image_url: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=500&q=80',
          sort_order: 2
        },
        {
          name: 'Inhalers',
          category: 'Respiratory',
          description: 'Metered-dose inhalers and dry powder devices for effective asthma and respiratory care.',
          image_url: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=500&q=80',
          sort_order: 3
        },
        {
          name: 'Syrups & Suspensions',
          category: 'Oral Liquids',
          description: 'Paediatric and adult therapeutic liquid formulations with pleasant taste and high efficacy.',
          image_url: 'https://images.unsplash.com/photo-1550572017-ed21f6481a54?auto=format&fit=crop&w=500&q=80',
          sort_order: 4
        },
        {
          name: 'Drops',
          category: 'Ophthalmic & ENT',
          description: 'Precision eye, ear, and nasal drops manufactured under sterile conditions.',
          image_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80',
          sort_order: 5
        },
        {
          name: 'Gels & Lotions',
          category: 'Topicals',
          description: 'Dermatological and analgesic formulations for soothing topical care and fast absorption.',
          image_url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=80',
          sort_order: 6
        },
        {
          name: 'Powders & Sachets',
          category: 'Nutraceuticals & ORS',
          description: 'Oral rehydration salts, protein supplements, and digestive soluble powders.',
          image_url: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=500&q=80',
          sort_order: 7
        }
      ];

      for (const p of initialProducts) {
        await pool.query(
          'INSERT INTO products (name, category, description, image_url, sort_order) VALUES (?, ?, ?, ?, ?)',
          [p.name, p.category, p.description, p.image_url, p.sort_order]
        );
      }
    }

    // Check if partners has data
    const [partCount] = await pool.query('SELECT COUNT(*) as cnt FROM partners');
    if (partCount[0].cnt === 0) {
      console.log('Seeding initial partners from mockup...');
      const initialPartners = [
        { name: 'Apollo Pharmacy', tagline: 'Pharmacy Partner', sort_order: 1 },
        { name: 'Sun Pharma', tagline: 'Leading Pharmaceutical', sort_order: 2 },
        { name: 'Cipla', tagline: 'Caring for Life', sort_order: 3 },
        { name: 'Mankind', tagline: 'Serving Life', sort_order: 4 },
        { name: 'Zydus', tagline: 'Dedicated To Life', sort_order: 5 },
        { name: 'Dr. Reddy\'s', tagline: 'Good Health Can\'t Wait', sort_order: 6 }
      ];

      for (const p of initialPartners) {
        await pool.query(
          'INSERT INTO partners (name, tagline, sort_order) VALUES (?, ?, ?)',
          [p.name, p.tagline, p.sort_order]
        );
      }
    }

    // Check if services has data
    const [servCount] = await pool.query('SELECT COUNT(*) as cnt FROM services');
    if (servCount[0].cnt === 0) {
      console.log('Seeding initial services from mockup...');
      const initialServices = [
        {
          title: 'Medicine Distribution',
          description: 'End-to-end pharmaceutical logistics ensuring high quality prescription and OTC drugs reach pharmacies and hospitals safely.',
          icon_name: 'Truck',
          sort_order: 1
        },
        {
          title: 'Wholesale Supply',
          description: 'Bulk drug supply with competitive pricing, strict temperature checks, and consistent batch availability.',
          icon_name: 'Building2',
          sort_order: 2
        },
        {
          title: 'Supply Chain Management',
          description: 'Optimized warehousing, smart inventory forecasting, and real-time shipment monitoring.',
          icon_name: 'Boxes',
          sort_order: 3
        },
        {
          title: 'Timely Delivery',
          description: 'Express transit networks ensuring emergency medicines and regular refills arrive right on schedule.',
          icon_name: 'Clock',
          sort_order: 4
        },
        {
          title: 'Healthcare Support',
          description: '24/7 dedicated customer service, pharmacist consultations, and regulatory documentation assistance.',
          icon_name: 'HeartHandshake',
          sort_order: 5
        }
      ];

      for (const s of initialServices) {
        await pool.query(
          'INSERT INTO services (title, description, icon_name, sort_order) VALUES (?, ?, ?, ?)',
          [s.title, s.description, s.icon_name, s.sort_order]
        );
      }
    }

    // Check if admin user exists
    const [adminCount] = await pool.query('SELECT COUNT(*) as cnt FROM admin_users');
    if (adminCount[0].cnt === 0) {
      console.log('Creating default admin user...');
      await pool.query(
        'INSERT INTO admin_users (username, password, name, role) VALUES (?, ?, ?, ?)',
        ['admin', 'admin123', 'System Administrator', 'admin']
      );
    }

    console.log('Database initialization completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error during database initialization:', err);
    process.exit(1);
  }
}

initDatabase();
