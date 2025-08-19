# EC2 Deployment Guide - Team Wolf Registration Portal 🐺

## Prerequisites

### 1. EC2 Instance Setup
- Launch an EC2 instance (Amazon Linux 2 recommended)
- Instance type: t2.micro or larger
- Storage: At least 8GB
- Security Group: Allow inbound traffic on ports 22 (SSH) and 3000 (HTTP)

### 2. Security Group Configuration
```
Type: SSH
Protocol: TCP
Port Range: 22
Source: Your IP address

Type: Custom TCP Rule
Protocol: TCP
Port Range: 3000
Source: 0.0.0.0/0 (or restrict to specific IPs)
```

## Step-by-Step Deployment

### Step 1: Connect to Your EC2 Instance
```bash
ssh -i your-key-pair.pem ec2-user@your-ec2-public-ip
```

### Step 2: Run the Setup Script
```bash
# Download and run the EC2 setup script
curl -sSL https://raw.githubusercontent.com/your-username/new-registration-app/main/deploy/ec2-setup.sh | bash

# Log out and log back in to apply Docker group changes
exit
ssh -i your-key-pair.pem ec2-user@your-ec2-public-ip
```

### Step 3: Clone Your Repository
```bash
cd /opt/team-wolf-portal
git clone https://github.com/your-username/new-registration-app.git .
```

### Step 4: Deploy the Application
```bash
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```

### Step 5: Verify Deployment
```bash
# Check if the application is running
curl http://localhost:3000/health

# Check container status
docker-compose ps

# View logs if needed
docker-compose logs -f
```

## Access Your Application

Once deployed, access your application at:
```
http://your-ec2-public-ip:3000
```

## Management Commands

### Start/Stop the Application
```bash
# Stop the application
docker-compose down

# Start the application
docker-compose up -d

# Restart the application
docker-compose restart
```

### View Logs
```bash
# View all logs
docker-compose logs

# Follow logs in real-time
docker-compose logs -f

# View logs for specific service
docker-compose logs web
```

### Update the Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose up --build -d
```

## Backup and Restore

### Backup Database
```bash
# Create backup directory
mkdir -p ~/backups

# Copy database file
cp /opt/team-wolf-portal/data/database.db ~/backups/database-$(date +%Y%m%d-%H%M%S).db
```

### Restore Database
```bash
# Stop the application
docker-compose down

# Restore database
cp ~/backups/database-YYYYMMDD-HHMMSS.db /opt/team-wolf-portal/data/database.db

# Start the application
docker-compose up -d
```

## Monitoring

### Health Check
```bash
curl http://localhost:3000/health
```

### System Resources
```bash
# Check disk usage
df -h

# Check memory usage
free -h

# Check Docker container resources
docker stats
```

## Troubleshooting

### Common Issues

#### Port 3000 Already in Use
```bash
# Find what's using port 3000
sudo netstat -tulpn | grep 3000

# Kill the process if needed
sudo kill -9 <process-id>
```

#### Docker Permission Issues
```bash
# Add user to docker group
sudo usermod -a -G docker ec2-user

# Log out and log back in
exit
ssh -i your-key-pair.pem ec2-user@your-ec2-public-ip
```

#### Application Won't Start
```bash
# Check logs
docker-compose logs

# Check if all files are present
ls -la /opt/team-wolf-portal

# Rebuild from scratch
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

#### Database Issues
```bash
# Reset database (WARNING: This will delete all data)
docker-compose down
rm -f /opt/team-wolf-portal/data/database.db
docker-compose up -d
```

## Security Considerations

1. **Firewall**: Only open necessary ports (22, 3000)
2. **SSL/TLS**: Consider using a reverse proxy with SSL (nginx + Let's Encrypt)
3. **Updates**: Regularly update the EC2 instance and Docker images
4. **Backups**: Set up automated database backups
5. **Monitoring**: Implement log monitoring and alerting

## Performance Optimization

### For Production Use
1. **Use a reverse proxy** (nginx) for better performance
2. **Enable gzip compression**
3. **Set up SSL/TLS** with Let's Encrypt
4. **Use a proper database** (PostgreSQL/MySQL) for better performance
5. **Implement caching** (Redis) for session management
6. **Set up monitoring** (CloudWatch, Prometheus)

### Example nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Support

For issues or questions:
1. Check the application logs: `docker-compose logs`
2. Review this deployment guide
3. Check the main README.md file
4. Open an issue in the repository

---

**Created by Dinesh Kumar - Team Wolf** 🐺
