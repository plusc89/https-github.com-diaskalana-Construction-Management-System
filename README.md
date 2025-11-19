# Construction Management System

A comprehensive web-based construction management system built with modern technologies to streamline project management, task tracking, budget control, material inventory, and workforce management.

## Features

### Core Functionality

- **Project Management**: Create and manage construction projects with detailed information including location, timeline, budget, and status tracking
- **Task Management**: Organize work with task assignment, priority levels, status tracking, and deadlines
- **Budget Tracking**: Monitor project expenses with estimated vs actual costs across multiple categories
- **Material Inventory**: Track materials, quantities, suppliers, and delivery status
- **Workforce Management**: Assign workers to projects and track their roles and responsibilities
- **User Authentication**: Secure JWT-based authentication with role-based access control

### User Roles

- **Admin**: Full system access
- **Manager**: Project creation and management
- **Supervisor**: Task and worker oversight
- **Worker**: Task viewing and updates

## Tech Stack

### Backend
- **Node.js** with **Express.js** - REST API server
- **TypeScript** - Type-safe backend development
- **Prisma ORM** - Database modeling and queries
- **PostgreSQL** - Relational database
- **JWT** - Secure authentication
- **bcrypt** - Password hashing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type-safe frontend development
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **date-fns** - Date formatting

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Project Structure

```
Construction-Management-System/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth & validation
│   │   ├── config/          # Database config
│   │   ├── utils/           # Helper functions
│   │   └── index.ts         # Server entry point
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ (if running without Docker)
- PostgreSQL 15+ (if running without Docker)
- Docker and Docker Compose (for containerized deployment)

### Option 1: Running with Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Construction-Management-System
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - Database: PostgreSQL on port 5432

4. **Stop the services**
   ```bash
   docker-compose down
   ```

### Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your database credentials:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/construction_db"
   JWT_SECRET="your-secret-key"
   JWT_EXPIRES_IN="7d"
   PORT=3000
   NODE_ENV="development"
   FRONTEND_URL="http://localhost:5173"
   ```

4. **Run database migrations**
   ```bash
   npm run prisma:migrate
   ```

5. **Generate Prisma Client**
   ```bash
   npm run prisma:generate
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

   The backend API will be available at http://localhost:3000

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional)

   Create `.env.local`:
   ```
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The frontend will be available at http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Budget
- `GET /api/budget/project/:projectId` - Get budget by project
- `POST /api/budget` - Create budget item
- `PUT /api/budget/:id` - Update budget item
- `DELETE /api/budget/:id` - Delete budget item

### Materials
- `GET /api/materials/project/:projectId` - Get materials by project
- `POST /api/materials` - Create material
- `PUT /api/materials/:id` - Update material
- `DELETE /api/materials/:id` - Delete material

### Workers
- `GET /api/workers` - Get all workers
- `GET /api/workers/project/:projectId` - Get workers by project
- `POST /api/workers/assign` - Assign worker to project
- `DELETE /api/workers/:projectId/:workerId` - Remove worker from project

## Database Schema

The system uses PostgreSQL with the following main entities:

- **Users**: System users with different roles
- **Projects**: Construction projects
- **Tasks**: Project tasks with assignments
- **BudgetItems**: Budget tracking entries
- **Materials**: Inventory and material tracking
- **ProjectWorkers**: Worker assignments to projects

See `backend/prisma/schema.prisma` for the complete schema.

## Development

### Backend Development

```bash
cd backend

# Run in development mode with hot reload
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Open Prisma Studio (database GUI)
npm run prisma:studio
```

### Frontend Development

```bash
cd frontend

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Testing

### Create a Test Account

1. Navigate to http://localhost:5173/register
2. Register with:
   - Name: Test Admin
   - Email: admin@test.com
   - Password: password123
   - Role: Admin

3. Login and start creating projects!

## Production Deployment

### Environment Variables for Production

Make sure to change these in production:

```env
# Backend .env
DATABASE_URL="postgresql://secure_user:secure_password@db_host:5432/production_db"
JWT_SECRET="use-a-strong-random-secret-key"
NODE_ENV="production"
FRONTEND_URL="https://your-domain.com"
```

### Building for Production

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## Security Considerations

- All passwords are hashed using bcrypt
- JWT tokens for secure authentication
- Environment variables for sensitive data
- Input validation on all endpoints
- CORS configuration for allowed origins
- SQL injection protection via Prisma ORM

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue in the GitHub repository.

## Roadmap

Future enhancements:
- [ ] Real-time notifications
- [ ] File uploads for project documents
- [ ] Gantt chart for project timeline visualization
- [ ] Mobile app (React Native)
- [ ] Advanced reporting and analytics
- [ ] Integration with accounting software
- [ ] Time tracking for workers
- [ ] Equipment management module
- [ ] Client portal

## Acknowledgments

Built with modern web technologies to provide a robust solution for construction project management.
