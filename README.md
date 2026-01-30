# Go-Nimbus Knowledge Portal & Admin FAQ Management System

A complete full-stack solution for managing and displaying technical FAQs for Aiello AI Voice Assistant, featuring a beautiful public knowledge portal and a powerful admin dashboard.

## 🌟 Features

### Public Knowledge Portal
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Interactive FAQ Accordion** - Expandable/collapsible FAQ sections
- **Smooth Animations** - Professional transitions and effects
- **Multi-Section Layout** - Overview, Technology, Features, Technical FAQs, Integration, Support
- **Search Functionality** - Quick FAQ search capability
- **Sticky Navigation** - Easy access to different sections

### Admin Dashboard
- **CRUD Operations** - Create, Read, Update, Delete FAQs
- **Category Management** - Organize FAQs by category (Technical, Privacy, Integration, Features, Support)
- **Draft/Published Status** - Control FAQ visibility
- **Display Order Control** - Set custom ordering for FAQs
- **Search & Filter** - Find FAQs quickly
- **Real-time Stats** - Track total FAQs, published count, categories
- **Rich Text Support** - HTML formatting in answers
- **Export/Import** - JSON export for backups and migration
- **Audit Logging** - Track all changes to FAQs

### Backend API
- **RESTful API** - Clean, documented endpoints
- **SQLite Database** - Lightweight, file-based database
- **Pagination Support** - Handle large datasets efficiently
- **Error Handling** - Comprehensive error responses
- **CORS Enabled** - Cross-origin resource sharing
- **Health Check** - Monitor system status

## 📁 Project Structure

```
go-nimbus-faq-system/
├── server.js                           # Express backend server
├── package.json                        # Node.js dependencies
├── faqs.db                            # SQLite database (auto-created)
├── admin-dashboard.html               # Admin interface
├── go-nimbus-knowledge-portal.html    # Public FAQ portal
└── README.md                          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Start the Server**
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

3. **Access the Applications**
- **Public Portal**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **API Documentation**: http://localhost:3000/api/health

### Default Port
The server runs on port **3000** by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=8080 npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### Get All FAQs
```http
GET /api/faqs
```

**Query Parameters:**
- `category` (optional) - Filter by category
- `status` (optional) - Filter by status (published/draft)
- `search` (optional) - Search in questions and answers
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Items per page (default: 50)

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "question": "How does AVA work?",
      "answer": "<p>AVA is an AI-powered...</p>",
      "category": "technical",
      "display_order": 1,
      "status": "published",
      "created_at": "2025-01-30 10:00:00",
      "updated_at": "2025-01-30 10:00:00"
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 50,
    "totalPages": 1
  }
}
```

#### Get Single FAQ
```http
GET /api/faqs/:id
```

#### Create FAQ
```http
POST /api/faqs
```

**Request Body:**
```json
{
  "question": "What is AVA?",
  "answer": "<p>AVA stands for...</p>",
  "category": "technical",
  "display_order": 1,
  "status": "published"
}
```

#### Update FAQ
```http
PUT /api/faqs/:id
```

**Request Body:** Same as Create FAQ

#### Delete FAQ
```http
DELETE /api/faqs/:id
```

#### Get Categories
```http
GET /api/categories
```

#### Get Statistics
```http
GET /api/stats
```

**Response:**
```json
{
  "total": 25,
  "published": 20,
  "draft": 5,
  "categories": 5,
  "lastUpdated": "2025-01-30 15:30:00"
}
```

#### Export FAQs (JSON)
```http
GET /api/export/json?status=published
```

Downloads a JSON file with all published FAQs.

#### Import FAQs (Bulk)
```http
POST /api/import/json
```

**Request Body:** Array of FAQ objects

#### Get Audit Log
```http
GET /api/audit-log?limit=100
```

#### Health Check
```http
GET /api/health
```

## 🎨 Admin Dashboard Features

### Dashboard Overview
- Real-time statistics (Total, Published, Categories, Last Updated)
- Visual stat cards with color coding
- Quick access to all FAQs

### FAQ Management
1. **Add New FAQ**
   - Click "Add New FAQ" button
   - Fill in question, answer (with HTML support), category, order, status
   - Click "Save FAQ"

2. **Edit FAQ**
   - Click pencil icon (✏️) on any FAQ row
   - Modify fields as needed
   - Click "Save FAQ"

3. **Delete FAQ**
   - Click trash icon (🗑️) on any FAQ row
   - Confirm deletion

4. **Search FAQs**
   - Use search bar to filter by question, answer, or category
   - Results update in real-time

### Categories
- **Technical** - Technical specifications, features, capabilities
- **Privacy** - Privacy controls, data collection, GDPR compliance
- **Integration** - System integration, deployment, compatibility
- **Features** - Product features, functionalities, use cases
- **Support** - Customer support, maintenance, training

### Status Options
- **Published** - Visible on public portal
- **Draft** - Hidden from public, saved for later

## 🔧 Configuration

### Database
The system uses SQLite for data storage. The database file (`faqs.db`) is automatically created on first run with sample data.

### Sample Data
The system includes 7 pre-loaded FAQs covering:
- AVA activation and privacy
- Data collection and protection
- Language and voice options
- Multi-intent NLU technology
- Smart room device control
- Hotel system integration
- Support and maintenance

### Customization

#### Changing Categories
Edit the `insertCategories()` function in `server.js`:

```javascript
const categories = [
  { name: 'custom', display_name: 'Custom Category' },
  // Add more categories
];
```

#### Modifying Admin Interface
The admin dashboard is in `admin-dashboard.html`. All styles are embedded in the `<style>` section.

#### Updating Public Portal
The public portal is in `go-nimbus-knowledge-portal.html`. Customize colors, fonts, and layout in the CSS variables:

```css
:root {
  --primary: #0a2540;
  --secondary: #00d4ff;
  --accent: #ff6b35;
  /* More variables... */
}
```

## 🔐 Security Considerations

**For Production Deployment:**

1. **Add Authentication**
   - Implement user login for admin dashboard
   - Use JWT tokens or session management
   - Add role-based access control (RBAC)

2. **Database Security**
   - Use environment variables for sensitive data
   - Consider upgrading to PostgreSQL/MySQL for production
   - Implement database backups

3. **API Security**
   - Add rate limiting
   - Implement API key authentication
   - Enable HTTPS
   - Add input validation and sanitization

4. **Environment Variables**
   Create a `.env` file:
   ```
   PORT=3000
   NODE_ENV=production
   DB_PATH=./faqs.db
   JWT_SECRET=your-secret-key
   ```

## 📊 Database Schema

### faqs Table
```sql
CREATE TABLE faqs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL,
  display_order INTEGER,
  status TEXT DEFAULT 'draft',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### categories Table
```sql
CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### audit_log Table
```sql
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT NOT NULL,
  faq_id INTEGER,
  user_id TEXT,
  changes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## 🚢 Deployment

### Option 1: Traditional Hosting (VPS/Cloud)

1. Set up a server (Ubuntu/Debian recommended)
2. Install Node.js and npm
3. Clone/upload project files
4. Run `npm install --production`
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "go-nimbus-faq"
   pm2 save
   pm2 startup
   ```
6. Configure reverse proxy (Nginx/Apache)
7. Set up SSL certificate (Let's Encrypt)

### Option 2: Docker

Create `Dockerfile`:
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t go-nimbus-faq .
docker run -p 3000:3000 -v $(pwd)/faqs.db:/app/faqs.db go-nimbus-faq
```

### Option 3: Cloud Platforms
- **Heroku**: Easy deployment with git push
- **AWS Elastic Beanstalk**: Managed Node.js environment
- **Google Cloud Run**: Containerized deployment
- **DigitalOcean App Platform**: Simple deployment

## 🧪 Testing

### Manual Testing Checklist

**Admin Dashboard:**
- [ ] Create new FAQ
- [ ] Edit existing FAQ
- [ ] Delete FAQ
- [ ] Search FAQs
- [ ] Change FAQ status
- [ ] Reorder FAQs
- [ ] Export FAQs
- [ ] Import FAQs

**Public Portal:**
- [ ] View all sections
- [ ] Expand/collapse FAQs
- [ ] Search FAQs
- [ ] Navigate between sections
- [ ] Responsive design on mobile
- [ ] Smooth scrolling

**API:**
- [ ] GET all FAQs
- [ ] GET single FAQ
- [ ] POST new FAQ
- [ ] PUT update FAQ
- [ ] DELETE FAQ
- [ ] GET statistics
- [ ] Export JSON

## 📝 TODO / Future Enhancements

- [ ] User authentication and authorization
- [ ] Rich text editor (WYSIWYG) for FAQ answers
- [ ] Image upload support
- [ ] FAQ versioning/history
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Email notifications for changes
- [ ] FAQ approval workflow
- [ ] Custom themes/branding
- [ ] API documentation with Swagger
- [ ] Automated backups
- [ ] Search analytics (track popular searches)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for commercial or personal purposes.

## 📞 Support

For questions or issues:
- Create an issue in the GitHub repository
- Email: support@go-nimbus.com
- Documentation: https://docs.go-nimbus.com

## 🙏 Acknowledgments

- **Aiello Inc.** - For the innovative AI Voice Assistant technology
- **Go-Nimbus Team** - For the vision and requirements
- Built with ❤️ using Express.js and SQLite

---

**Version:** 1.0.0  
**Last Updated:** January 30, 2025  
**Author:** Go-Nimbus Development Team
