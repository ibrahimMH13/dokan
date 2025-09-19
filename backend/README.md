# Dokan Backend API


This is the backend API for the Dokan application, built with Laravel 12 and featuring authentication with Laravel Sanctum.

## Prerequisites

Before you begin, ensure you have the following installed:
- [PHP](https://www.php.net/) (v8.2 or higher)
- [Composer](https://getcomposer.org/)
- [Node.js](https://nodejs.org/) (v18 or higher) for asset compilation
- [MySQL](https://www.mysql.com/) or [SQLite](https://www.sqlite.org/) for database

## Setup Instructions

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd dokan/backend
   ```

2. **Install PHP dependencies**:
   ```bash
   composer install
   ```

3. **Install Node.js dependencies** (for asset compilation):
   ```bash
   npm install
   ```

4. **Environment Configuration**:
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Generate application key
   php artisan key:generate
   ```

5. **Database Configuration**:
   Edit your `.env` file and configure your database settings:
   ```bash
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=dokan
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

   For SQLite (simpler setup):
   ```bash
   DB_CONNECTION=sqlite
   DB_DATABASE=/absolute/path/to/database/database.sqlite
   ```

6. **Create database** (if using SQLite):
   ```bash
   touch database/database.sqlite
   ```

7. **Run database migrations**:
   ```bash
   php artisan migrate
   ```

8. **Start the development server**:
   ```bash
   # Option 1: Simple server
   php artisan serve
   
   # Option 2: Full development environment (recommended)
   composer run dev
   ```

   The API will be available at [http://localhost:8000](http://localhost:8000).

## Available Scripts

- `composer run dev` - Starts full development environment (server, queue, logs, vite)
- `composer run test` - Runs the test suite
- `php artisan serve` - Starts the development server
- `php artisan migrate` - Runs database migrations
- `php artisan migrate:fresh --seed` - Resets database and runs seeders

## Technology Stack

- **Framework**: Laravel 12
- **Authentication**: Laravel Sanctum
- **Database**: MySQL/SQLite with Eloquent ORM
- **Testing**: PHPUnit
- **Development Tools**: Laravel Pail, Laravel Sail

## API Authentication

This API uses Laravel Sanctum for authentication. Include the authentication token in the Authorization header:

```bash
Authorization: Bearer your_token_here
```

## Project Structure

```
app/
├── Http/
│   ├── Controllers/     # API Controllers
│   └── Middleware/      # Custom middleware
├── Models/             # Eloquent models
└── Providers/          # Service providers
database/
├── migrations/         # Database migrations
├── seeders/           # Database seeders
└── factories/         # Model factories
routes/
├── api.php            # API routes
└── web.php            # Web routes
tests/                 # PHPUnit tests
```

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework.

You may also try the [Laravel Bootcamp](https://bootcamp.laravel.com), where you will be guided through building a modern Laravel application from scratch.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

- **[Vehikl](https://vehikl.com)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Redberry](https://redberry.international/laravel-development)**
- **[Active Logic](https://activelogic.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
