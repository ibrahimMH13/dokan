# Dokan

A full-stack web application built with Next.js frontend and Laravel backend API.

## Project Structure

```
dokan/
├── frontend/           # Next.js frontend application
├── backend/           # Laravel API backend
└── README.md         # This file
```

## Technology Stack

**Frontend:**
- Next.js 15.5.3 with App Router
- TypeScript
- Tailwind CSS 4
- Axios for API calls
- Custom authentication hooks

**Backend:**
- Laravel 12
- Laravel Sanctum for authentication
- MySQL/SQLite database
- PHPUnit for testing

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [PHP](https://www.php.net/) v8.2 or higher
- [Composer](https://getcomposer.org/)
- [MySQL](https://www.mysql.com/) or [SQLite](https://www.sqlite.org/)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd dokan
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   composer install
   npm install
   cp .env.example .env
   php artisan key:generate
   ```

   Configure your database in `.env`, then:
   ```bash
   php artisan migrate
   composer run dev
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

   Create `.env.local`:
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

   Start the frontend:
   ```bash
   npm run dev
   ```

4. **Access the application:**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:8000](http://localhost:8000)

## Development

### Running Both Services

For development, you'll need to run both frontend and backend:

```bash
# Terminal 1 - Backend
cd backend
composer run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### Available Scripts

**Backend:**
- `composer run dev` - Full development environment
- `composer run test` - Run tests
- `php artisan serve` - Simple server

**Frontend:**
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run lint` - Code linting

## Features

- User authentication (login/register)
- Dashboard interface
- API-based architecture
- Responsive design with Tailwind CSS
- Token-based authentication with Laravel Sanctum

## Project Documentation

For detailed setup and development information:
- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).