// server.js - Go-Nimbus FAQ Management Backend
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./faqs.db', (err) => {
    if (err) {
        console.error('Error opening database:', err);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    db.run(`
        CREATE TABLE IF NOT EXISTS faqs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            question TEXT NOT NULL,
            answer TEXT NOT NULL,
            category TEXT NOT NULL,
            display_order INTEGER,
            status TEXT DEFAULT 'draft',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) {
            console.error('Error creating table:', err);
        } else {
            console.log('FAQs table ready');
            // Insert sample data if table is empty
            db.get('SELECT COUNT(*) as count FROM faqs', (err, row) => {
                if (!err && row.count === 0) {
                    insertSampleData();
                }
            });
        }
    });

    // Create categories table
    db.run(`
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            display_name TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (!err) {
            console.log('Categories table ready');
            insertCategories();
        }
    });

    // Create audit log table
    db.run(`
        CREATE TABLE IF NOT EXISTS audit_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            action TEXT NOT NULL,
            faq_id INTEGER,
            user_id TEXT,
            changes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

// Insert default categories
function insertCategories() {
    const categories = [
        { name: 'technical', display_name: 'Technical' },
        { name: 'privacy', display_name: 'Privacy & Security' },
        { name: 'integration', display_name: 'Integration' },
        { name: 'features', display_name: 'Features' },
        { name: 'support', display_name: 'Support' }
    ];

    categories.forEach(cat => {
        db.run(
            'INSERT OR IGNORE INTO categories (name, display_name) VALUES (?, ?)',
            [cat.name, cat.display_name]
        );
    });
}

// Insert sample FAQ data
function insertSampleData() {
    const sampleFAQs = [
        {
            question: 'How does AVA activation work? Is it always listening?',
            answer: '<p><strong>No, AVA is NOT always listening.</strong> The system operates with strict privacy controls. AVA remains completely off until the guest says the trigger phrase "Hello AI". Only then does it capture up to 8 seconds of audio for command processing, with no audio recordings stored.</p><p><strong>Guest Control:</strong> Users can mute or unplug AVA at any time to immediately stop all voice processing.</p>',
            category: 'privacy',
            display_order: 1,
            status: 'published'
        },
        {
            question: 'What data does AVA collect and how is it protected?',
            answer: '<p><strong>AVA does NOT collect personally identifiable information</strong> (names, phone numbers, emails). Only essential operational data is collected:</p><ul><li>Room Number - Associate requests with guest rooms</li><li>Query Text - Voice-to-text conversion after trigger phrase</li><li>Control Commands - Execute in-room feature controls</li><li>Device Info - Technical logs (status, power, network)</li><li>Timestamps - Service tracking and performance analysis</li></ul><p><strong>Security Measures:</strong> End-to-end encryption, strict access controls, regular security audits, and full GDPR compliance.</p>',
            category: 'privacy',
            display_order: 2,
            status: 'published'
        },
        {
            question: 'What languages and voice options are supported?',
            answer: '<p>AVA\'s Neural TTS framework provides extensive multilingual support:</p><p><strong>40+ languages and dialects</strong> including English (US, UK, AU), Chinese (Mandarin, Cantonese), Japanese, Korean, Thai, Spanish, French, German, Arabic, Hindi, Portuguese, and many more regional variants.</p><p><strong>220+ voice options</strong> featuring male and female voices, multiple age demographics, regional accent variations, and professional vs. casual tones with brand-customizable voice profiles.</p>',
            category: 'technical',
            display_order: 3,
            status: 'published'
        },
        {
            question: 'How does the multi-intent NLU technology work?',
            answer: '<p>Aiello\'s proprietary <strong>Multi-Intent Natural Language Understanding</strong> framework represents a significant advancement over traditional keyword-based systems. It understands multiple intentions from a single conversation strand and executes sequential, logical actions.</p><p><strong>Example:</strong> Guest says "I\'m feeling cold and it\'s too bright in here, also can you order me some towels?"</p><p><strong>AVA Processing:</strong></p><ol><li>Intent 1: Temperature adjustment → Increase AC temperature</li><li>Intent 2: Lighting control → Dim room lights</li><li>Intent 3: Service request → Order towels to room</li></ol><p>All actions executed automatically in logical sequence.</p>',
            category: 'technical',
            display_order: 4,
            status: 'published'
        },
        {
            question: 'What smart room devices can AVA control?',
            answer: '<p>AVA integrates with comprehensive smart room infrastructure:</p><ul><li><strong>Lighting:</strong> On/Off, Dimming, Scene presets (Morning, Night, Reading)</li><li><strong>HVAC:</strong> Temperature control, Mode selection (Cool/Heat/Auto)</li><li><strong>Window Coverings:</strong> Open/Close curtains, Blinds adjustment</li><li><strong>Entertainment:</strong> TV power, Channel selection, Volume control, Input switching</li><li><strong>Door Locks:</strong> Status checking (security protocols apply)</li></ul><p><strong>Integration Protocols:</strong> BACnet, KNX, Zigbee/Z-Wave, MQTT, REST API, and PMS Integration.</p>',
            category: 'features',
            display_order: 5,
            status: 'published'
        },
        {
            question: 'How does AVA integrate with existing hotel systems?',
            answer: '<p>AVA is designed as a <strong>plug-and-play solution</strong> with comprehensive integration capabilities for Property Management Systems (PMS), Task Management Systems (TMS), Telephony (PBX), and Digital Signage.</p><p><strong>Typical deployment timeline: 2-4 weeks</strong></p><ol><li>System Assessment (1-2 days)</li><li>API Configuration (3-5 days)</li><li>Knowledge Base Setup (2-3 days)</li><li>Device Installation (1 week)</li><li>Staff Training (2 days)</li><li>Testing & Optimization (3-5 days)</li><li>Go-Live Support (ongoing)</li></ol>',
            category: 'integration',
            display_order: 6,
            status: 'published'
        },
        {
            question: 'What support and maintenance is provided?',
            answer: '<p>Aiello provides comprehensive 24/7 support including:</p><ul><li><strong>Technical Support:</strong> 24/7 hotline and email (Critical: <1 hour, Standard: <4 hours)</li><li><strong>System Monitoring:</strong> Proactive health checks with automatic alerts</li><li><strong>Software Updates:</strong> Quarterly feature releases</li><li><strong>Hardware Warranty:</strong> 2-year comprehensive coverage with 48-hour replacement</li><li><strong>Training:</strong> Initial + ongoing programs with on-demand webinars</li></ul>',
            category: 'support',
            display_order: 7,
            status: 'published'
        }
    ];

    const stmt = db.prepare(`
        INSERT INTO faqs (question, answer, category, display_order, status)
        VALUES (?, ?, ?, ?, ?)
    `);

    sampleFAQs.forEach(faq => {
        stmt.run(faq.question, faq.answer, faq.category, faq.display_order, faq.status);
    });

    stmt.finalize();
    console.log('Sample FAQ data inserted');
}

// ==================== API ENDPOINTS ====================

// GET all FAQs with filtering and pagination
app.get('/api/faqs', (req, res) => {
    const { category, status, search, page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM faqs WHERE 1=1';
    const params = [];

    if (category) {
        query += ' AND category = ?';
        params.push(category);
    }

    if (status) {
        query += ' AND status = ?';
        params.push(status);
    }

    if (search) {
        query += ' AND (question LIKE ? OR answer LIKE ?)';
        params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY display_order ASC, created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            // Get total count
            let countQuery = 'SELECT COUNT(*) as total FROM faqs WHERE 1=1';
            const countParams = [];

            if (category) {
                countQuery += ' AND category = ?';
                countParams.push(category);
            }
            if (status) {
                countQuery += ' AND status = ?';
                countParams.push(status);
            }
            if (search) {
                countQuery += ' AND (question LIKE ? OR answer LIKE ?)';
                countParams.push(`%${search}%`, `%${search}%`);
            }

            db.get(countQuery, countParams, (err, count) => {
                res.json({
                    data: rows,
                    pagination: {
                        total: count ? count.total : 0,
                        page: parseInt(page),
                        limit: parseInt(limit),
                        totalPages: count ? Math.ceil(count.total / limit) : 0
                    }
                });
            });
        }
    });
});

// GET single FAQ by ID
app.get('/api/faqs/:id', (req, res) => {
    db.get('SELECT * FROM faqs WHERE id = ?', [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (!row) {
            res.status(404).json({ error: 'FAQ not found' });
        } else {
            res.json(row);
        }
    });
});

// CREATE new FAQ
app.post('/api/faqs', (req, res) => {
    const { question, answer, category, display_order, status } = req.body;

    if (!question || !answer || !category) {
        return res.status(400).json({ error: 'Question, answer, and category are required' });
    }

    db.run(
        `INSERT INTO faqs (question, answer, category, display_order, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
        [question, answer, category, display_order || null, status || 'draft'],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                // Log audit
                logAudit('CREATE', this.lastID, 'system', { question, category });
                
                res.status(201).json({
                    id: this.lastID,
                    message: 'FAQ created successfully'
                });
            }
        }
    );
});

// UPDATE FAQ
app.put('/api/faqs/:id', (req, res) => {
    const { question, answer, category, display_order, status } = req.body;
    const id = req.params.id;

    if (!question || !answer || !category) {
        return res.status(400).json({ error: 'Question, answer, and category are required' });
    }

    db.run(
        `UPDATE faqs 
         SET question = ?, answer = ?, category = ?, display_order = ?, status = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [question, answer, category, display_order || null, status || 'draft', id],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (this.changes === 0) {
                res.status(404).json({ error: 'FAQ not found' });
            } else {
                // Log audit
                logAudit('UPDATE', id, 'system', { question, category });
                
                res.json({ message: 'FAQ updated successfully' });
            }
        }
    );
});

// DELETE FAQ
app.delete('/api/faqs/:id', (req, res) => {
    const id = req.params.id;

    db.run('DELETE FROM faqs WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ error: 'FAQ not found' });
        } else {
            // Log audit
            logAudit('DELETE', id, 'system', {});
            
            res.json({ message: 'FAQ deleted successfully' });
        }
    });
});

// GET all categories
app.get('/api/categories', (req, res) => {
    db.all('SELECT * FROM categories ORDER BY display_name', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// GET statistics
app.get('/api/stats', (req, res) => {
    const stats = {};

    // Total FAQs
    db.get('SELECT COUNT(*) as total FROM faqs', (err, row) => {
        stats.total = row ? row.total : 0;

        // Published FAQs
        db.get('SELECT COUNT(*) as published FROM faqs WHERE status = "published"', (err, row) => {
            stats.published = row ? row.published : 0;

            // Draft FAQs
            db.get('SELECT COUNT(*) as draft FROM faqs WHERE status = "draft"', (err, row) => {
                stats.draft = row ? row.draft : 0;

                // Categories count
                db.get('SELECT COUNT(DISTINCT category) as categories FROM faqs', (err, row) => {
                    stats.categories = row ? row.categories : 0;

                    // Last updated
                    db.get('SELECT MAX(updated_at) as last_updated FROM faqs', (err, row) => {
                        stats.lastUpdated = row ? row.last_updated : null;

                        res.json(stats);
                    });
                });
            });
        });
    });
});

// EXPORT FAQs as JSON
app.get('/api/export/json', (req, res) => {
    const { status = 'published' } = req.query;

    db.all(
        'SELECT * FROM faqs WHERE status = ? ORDER BY display_order ASC, created_at DESC',
        [status],
        (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.setHeader('Content-Type', 'application/json');
                res.setHeader('Content-Disposition', `attachment; filename=faqs_${Date.now()}.json`);
                res.send(JSON.stringify(rows, null, 2));
            }
        }
    );
});

// BULK import FAQs from JSON
app.post('/api/import/json', (req, res) => {
    const faqs = req.body;

    if (!Array.isArray(faqs)) {
        return res.status(400).json({ error: 'Invalid data format. Expected an array of FAQs.' });
    }

    const stmt = db.prepare(`
        INSERT INTO faqs (question, answer, category, display_order, status)
        VALUES (?, ?, ?, ?, ?)
    `);

    let imported = 0;
    let errors = [];

    faqs.forEach((faq, index) => {
        if (!faq.question || !faq.answer || !faq.category) {
            errors.push(`Row ${index + 1}: Missing required fields`);
            return;
        }

        stmt.run(
            faq.question,
            faq.answer,
            faq.category,
            faq.display_order || null,
            faq.status || 'draft',
            (err) => {
                if (err) {
                    errors.push(`Row ${index + 1}: ${err.message}`);
                } else {
                    imported++;
                }
            }
        );
    });

    stmt.finalize(() => {
        res.json({
            message: 'Import completed',
            imported,
            errors: errors.length > 0 ? errors : null
        });
    });
});

// Audit logging function
function logAudit(action, faqId, userId, changes) {
    db.run(
        'INSERT INTO audit_log (action, faq_id, user_id, changes) VALUES (?, ?, ?, ?)',
        [action, faqId, userId, JSON.stringify(changes)]
    );
}

// GET audit logs
app.get('/api/audit-log', (req, res) => {
    const { limit = 100 } = req.query;

    db.all(
        'SELECT * FROM audit_log ORDER BY created_at DESC LIMIT ?',
        [parseInt(limit)],
        (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json(rows);
            }
        }
    );
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        database: 'connected'
    });
});

// Serve admin dashboard
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin-dashboard.html'));
});

// Serve public FAQ portal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'go-nimbus-knowledge-portal.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ========================================
    🚀 Go-Nimbus FAQ Server Running
    ========================================
    Port: ${PORT}
    Admin Dashboard: http://localhost:${PORT}/admin
    Public Portal: http://localhost:${PORT}
    API Endpoint: http://localhost:${PORT}/api
    ========================================
    `);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        } else {
            console.log('Database connection closed');
        }
        process.exit(0);
    });
});

module.exports = app;
