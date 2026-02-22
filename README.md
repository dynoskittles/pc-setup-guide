# PC Setup Guide - Modern Real-time Application

A modern, real-time synchronized PC Setup Guide with admin panel and live updates.

## Features

- ✨ Modern glassmorphism UI design
- 🔄 Real-time synchronization across all connected clients
- 🔐 Secure admin panel with authentication
- 📱 Fully responsive design
- 🚀 WebSocket-based instant updates
- 💫 Smooth animations and transitions
- 📊 Live connection monitoring

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Extract the files** to your desired directory

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Open your browser and navigate to: `http://localhost:3000`

## Deployment Options

### Option 1: Local Development
```bash
npm start
```
Visit `http://localhost:3000`

### Option 2: Production with PM2 (Recommended)
```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start server.js --name "pc-setup-guide"

# View logs
pm2 logs pc-setup-guide

# Stop the application
pm2 stop pc-setup-guide
```

### Option 3: Deploy to VPS/Cloud Server

#### Using Nginx as Reverse Proxy (Ubuntu/Debian)

1. **Install Node.js and dependencies:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Upload files and install:**
   ```bash
   npm install --production
   ```

3. **Start with PM2:**
   ```bash
   pm2 start server.js --name "pc-setup-guide"
   pm2 startup
   pm2 save
   ```

4. **Configure Nginx:**
   ```bash
   sudo nano /etc/nginx/sites-available/pc-setup-guide
   ```

   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable site:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/pc-setup-guide /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

6. **Add SSL with Let's Encrypt (Optional but Recommended):**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### Option 4: Deploy to Cloud Services

#### Heroku
1. Create a `Procfile` in the root directory:
   ```
   web: node server.js
   ```

2. Deploy:
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

#### Vercel/Railway/Render
- Connect your GitHub repository
- Set build command: `npm install`
- Set start command: `node server.js`
- Deploy!

## Default Admin Credentials

- **Username:** `Aether`
- **Password:** `Aether123!`

⚠️ **IMPORTANT:** Change these credentials in `server.js` before deploying to production!

## Configuration

### Change Port
Edit `server.js` and modify the PORT variable:
```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to your desired port
```

### Change Admin Credentials
Edit the login function in `index.html`:
```javascript
if (user === "Aether" && pass === "Aether123!") {
    // Change these values
}
```

### Customize Styling
All styles are in `index.html` within the `<style>` tag. Modify colors, fonts, and layouts as needed.

## File Structure

```
pc-setup-guide/
├── server.js          # Node.js backend with Socket.io
├── index.html         # Frontend application
├── package.json       # Dependencies and scripts
├── README.md          # This file
└── node_modules/      # Installed dependencies (created after npm install)
```

## API Endpoints

- `GET /api/games` - Get all games
- `POST /api/games` - Add new game
- `PUT /api/games/:id` - Update game
- `DELETE /api/games/:id` - Delete game
- `GET /api/clients` - Get connected clients count

## Socket.io Events

- `initialData` - Receives initial data on connection
- `gameAdded` - Broadcasted when a game is added
- `gameUpdated` - Broadcasted when a game is updated
- `gameDeleted` - Broadcasted when a game is deleted
- `dataUpdated` - Broadcasted when any data changes
- `clientCount` - Broadcasted client count updates

## Troubleshooting

### Port already in use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Dependencies not installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Real-time updates not working
- Check if WebSocket is supported in your browser
- Verify firewall settings allow WebSocket connections
- Check browser console for errors

## Performance Tips

1. **Use production mode:**
   ```bash
   NODE_ENV=production npm start
   ```

2. **Enable gzip compression** (add to server.js):
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

3. **Use a CDN** for static assets in production

4. **Implement database** for persistent storage instead of in-memory storage

## Security Recommendations

1. Change default admin credentials
2. Implement rate limiting on API endpoints
3. Add CSRF protection
4. Use environment variables for sensitive data
5. Implement proper authentication (JWT, sessions)
6. Add input validation and sanitization
7. Use HTTPS in production
8. Implement CORS properly for your domain

## Support

For issues or questions, refer to:
- Node.js documentation: https://nodejs.org/docs/
- Express.js documentation: https://expressjs.com/
- Socket.io documentation: https://socket.io/docs/

## License

This project is provided as-is for personal and commercial use.