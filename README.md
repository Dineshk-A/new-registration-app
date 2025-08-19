# Team Wolf Registration Portal 🐺

A modern, responsive registration webpage with visitor counter and day/night mode, built for easy deployment on EC2 using Docker.

## Features

- 🏠 **Home Page** with visitor counter
- 📝 **Registration Form** with validation
- 🌙 **Day/Night Mode** toggle
- 📱 **Responsive Design** for all devices
- 🐳 **Dockerized** for easy deployment
- ☁️ **EC2 Ready** with deployment scripts

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express
- **Database**: SQLite
- **Containerization**: Docker & Docker Compose
- **Deployment**: EC2 with automated scripts

## Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd new-registration-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Docker Development

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   ```
   http://localhost:3000
   ```

## EC2 Deployment

### Prerequisites

- EC2 instance (Amazon Linux 2 recommended)
- Security group allowing inbound traffic on port 3000
- SSH access to your EC2 instance

### Deployment Steps

1. **SSH into your EC2 instance**
   ```bash
   ssh -i your-key.pem ec2-user@your-ec2-ip
   ```

2. **Run the EC2 setup script**
   ```bash
   curl -sSL https://raw.githubusercontent.com/your-username/your-repo/main/deploy/ec2-setup.sh | bash
   ```

3. **Clone your repository**
   ```bash
   cd /opt/registration-app
   git clone https://github.com/Dineshk-A/new-registration-app.git .
   ```

4. **Deploy the application**
   ```bash
   chmod +x deploy/deploy.sh
   ./deploy/deploy.sh
   ```

5. **Access your application**
   ```
   http://your-ec2-public-ip:3000
   ```

## API Endpoints

- `GET /` - Home page
- `GET /api/visitors` - Get visitor count
- `POST /api/visitors/increment` - Increment visitor count
- `POST /api/register` - Register a new user
- `GET /health` - Health check endpoint

## Project Structure

```
new-registration-app/
├── public/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS with theme support
│   └── script.js       # JavaScript functionality
├── deploy/
│   ├── ec2-setup.sh    # EC2 environment setup
│   └── deploy.sh       # Application deployment
├── server.js           # Express server
├── package.json        # Node.js dependencies
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose setup
└── README.md          # This file
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## Security Features

- Helmet.js for security headers
- CORS protection
- Input validation
- Non-root Docker user
- SQLite injection protection

## Monitoring

- Health check endpoint at `/health`
- Docker health checks configured
- Application logs via `docker-compose logs`

## Troubleshooting

### Application won't start
```bash
# Check logs
docker-compose logs

# Restart services
docker-compose restart
```

### Database issues
```bash
# Reset database (will lose data)
rm -f database.db
docker-compose restart
```

### Port conflicts
```bash
# Check what's using port 3000
sudo netstat -tulpn | grep 3000

# Stop conflicting services
sudo systemctl stop <service-name>
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

---

**Created by Dinesh Kumar - Team Wolf** 🐺

For support or questions, please open an issue in the repository.
