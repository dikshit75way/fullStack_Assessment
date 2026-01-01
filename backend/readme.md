# Source Code Marketplace — Full Stack Application

A scalable and secure platform where developers can sell, share, and purchase source code projects. Users can browse projects, purchase them, leave feedback, and download the code. Admins can manage commissions, track earnings, and oversee transactions.

---

## Features

### Authentication & Authorization
- JWT Access + Refresh Token Flow  
- Role-based access (Admin, User, Developer)  
- Secure password hashing (bcrypt)  
- CORS protection  
- Secure cookie storage for refresh tokens  

### Project & Marketplace System
- Developers can upload projects as ZIP files  
- Add project details: title, description, screenshots, and modules  
- Users can purchase projects  
- Automatic commission transfer to admin wallet  
- Transaction history for both users and developers  
- Rating & feedback system for purchased projects  

### Wallet & Payments
- Users can maintain a wallet  
- Instant purchase transactions using wallet balance or integrated payment method  
- Admin can track earnings and commissions  
- Withdrawal functionality for developers  
- Cron jobs for periodic balance and commission processing  

### Public & Admin Analytics
- Total projects sold  
- Top-rated projects  
- Total revenue generated  
- User & developer activity tracking  
- Dashboard for admin to monitor platform performance  

---

## Backend Features
- Node.js + Express + TypeScript  
- MongoDB + Mongoose  
- Complete error handling  
- DTO validation with Joi  
- Logging with Winston  
- Security:  
  - JWT rate limiting  
  - Helmet  
  - Bruteforce attack protection  
- Modular folder structure  
- API versioning  

---

## Backend Setup Commands

```bash
mkdir source-code-marketplace-backend
cd source-code-marketplace-backend
npm init -y
