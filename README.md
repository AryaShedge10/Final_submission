# ConnectAI

An AI-powered networking platform that helps users connect and chat based on intelligent matching algorithms.

## 🚀 Features

- **User Authentication** - Secure registration and login system
- **AI-Powered Matching** - Intelligent user matching based on interests and topics
- **Real-time Chat** - Live messaging with Socket.IO
- **Topic-based Networking** - Connect with users who share similar interests
- **Responsive Design** - Modern UI built with React and Tailwind CSS
- **Secure API** - Rate-limited REST API with JWT authentication

## 🛠 Tech Stack

### Frontend

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time communication

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security middleware
- **Express Rate Limit** - API rate limiting

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/AryaShedge10/Final_submission
cd <project-folder>
```

### 2. Server Setup

```bash
cd server
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Configure your `.env` file:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/connectai

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server
PORT=5000
NODE_ENV=development

# CORS
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### 3. Client Setup

Open a new terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Configure your `.env` file:

```env
# Backend API URL
VITE_API_URL=http://localhost:5000
```

Start the client:

```bash
npm run dev
```

The client will run on `http://localhost:5173`

## 📁 Project Structure

```
connectai/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── auth/       # Authentication components
│   │   │   ├── chat/       # Chat-related components
│   │   │   ├── common/     # Common UI components
│   │   │   ├── landing/    # Landing page components
│   │   │   └── layout/     # Layout components
│   │   ├── context/        # React context providers
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service functions
│   │   ├── styles/         # CSS and styling files
│   │   └── utils/          # Utility functions
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middlewares/    # Express middlewares
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic services
│   │   └── utils/          # Utility functions
│   └── package.json
└── README.md
```

## 🔧 Available Scripts

### Server Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Client Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

## 🌐 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Matching

- `GET /api/matching/suggestions` - Get user suggestions

### Chat

- `GET /api/chat/rooms` - Get user's chat rooms
- `GET /api/chat/messages/:roomId` - Get chat messages
- `POST /api/chat/send` - Send a message

### Topics

- `GET /api/topics` - Get available topics
- `POST /api/topics` - Create new topic

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Rate limiting on API endpoints
- CORS configuration
- Helmet security headers
- Input validation and sanitization

## 🚀 Deployment

### Environment Variables for Production

Make sure to set secure values for production:

**Server:**

- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Strong, unique secret key
- `NODE_ENV=production`
- `CLIENT_URL` - Your frontend domain

**Client:**

- `VITE_API_URL` - Your backend API URL

### Build for Production

**Client:**

```bash
cd client
npm run build
```

**Server:**

```bash
cd server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions, please open an issue on the repository.

---

Built with ❤️ by the ConnectAI Team - Arya Shedge, Khushi Mohammd, and Rishika Kaur
