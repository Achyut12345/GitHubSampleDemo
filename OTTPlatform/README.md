# StreamHub - OTT Platform

A modern Over-The-Top (OTT) streaming platform built with .NET Core 8 and React.js. StreamHub provides a Netflix-like experience with user authentication, content management, video streaming, and personalized features.

## Features

### Backend (.NET Core 8 Web API)
- **JWT Authentication & Authorization** - Secure user authentication with JSON Web Tokens
- **Entity Framework Core** - Database management with In-Memory database for demo
- **RESTful API** - Clean, documented API endpoints
- **Content Management** - CRUD operations for movies, TV shows, and documentaries
- **User Management** - Registration, login, profile management
- **Watch History** - Track viewing progress and completed content
- **Favorites System** - Personal watchlist functionality
- **Search & Filter** - Content discovery with search capabilities

### Frontend (React.js with TypeScript)
- **Modern UI/UX** - Netflix-inspired dark theme design
- **Responsive Design** - Mobile-first approach with responsive layouts
- **Video Player** - Integrated video playback with ReactPlayer
- **Authentication Flow** - Login/register forms with validation
- **Content Browsing** - Grid layouts with hover effects and metadata
- **Search & Discovery** - Real-time search with filters
- **Personal Dashboard** - Favorites, watch history, and recommendations
- **Styled Components** - CSS-in-JS with theme system

## Technology Stack

### Backend
- **.NET Core 8** - Latest .NET framework
- **ASP.NET Core Web API** - RESTful web services
- **Entity Framework Core** - ORM with In-Memory database
- **JWT Bearer Authentication** - Secure token-based auth
- **AutoMapper** - Object-to-object mapping
- **Swagger/OpenAPI** - API documentation

### Frontend
- **React 18** with TypeScript
- **React Router** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Axios** - HTTP client for API requests
- **React Player** - Video playback component
- **Context API** - State management

## Project Structure

```
OTTPlatform/
├── OTTPlatform.API/                 # Backend .NET Core API
│   ├── Controllers/                 # API Controllers
│   │   ├── AuthController.cs        # Authentication endpoints
│   │   └── ContentController.cs     # Content management endpoints
│   ├── Data/                        # Database context and configuration
│   │   └── OTTDbContext.cs         # Entity Framework DbContext
│   ├── DTOs/                        # Data Transfer Objects
│   │   ├── AuthDto.cs              # Authentication DTOs
│   │   └── ContentDto.cs           # Content DTOs
│   ├── Models/                      # Entity models
│   │   ├── User.cs                 # User entity
│   │   ├── Content.cs              # Content entity
│   │   ├── Subscription.cs         # Subscription entity
│   │   ├── WatchHistory.cs         # Watch history entity
│   │   ├── UserFavorite.cs         # User favorites entity
│   │   └── ContentSeason.cs        # TV series seasons/episodes
│   ├── Services/                    # Business logic services
│   │   ├── AuthService.cs          # Authentication service
│   │   ├── JwtService.cs           # JWT token service
│   │   └── ContentService.cs       # Content management service
│   ├── Program.cs                   # Application startup configuration
│   └── appsettings.json            # Configuration settings
│
└── ott-frontend/                    # Frontend React application
    ├── src/
    │   ├── components/              # Reusable React components
    │   │   ├── Header.tsx          # Navigation header
    │   │   └── ContentCard.tsx     # Content display card
    │   ├── contexts/                # React contexts
    │   │   └── AuthContext.tsx     # Authentication context
    │   ├── pages/                   # Page components
    │   │   ├── Home.tsx            # Landing page
    │   │   ├── Login.tsx           # Login page
    │   │   ├── Register.tsx        # Registration page
    │   │   ├── ContentDetail.tsx   # Content detail page
    │   │   ├── Search.tsx          # Search page
    │   │   ├── Favorites.tsx       # User favorites
    │   │   ├── History.tsx         # Watch history
    │   │   └── Profile.tsx         # User profile
    │   ├── services/                # API services
    │   │   └── api.ts              # HTTP client and API calls
    │   ├── styles/                  # Styling and themes
    │   │   └── GlobalStyles.ts     # Styled components and theme
    │   └── App.tsx                  # Main application component
    └── package.json                 # Frontend dependencies
```

## Getting Started

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (version 16+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Backend Setup

1. **Navigate to the API directory:**
   ```bash
   cd OTTPlatform/OTTPlatform.API
   ```

2. **Restore NuGet packages:**
   ```bash
   dotnet restore
   ```

3. **Build the project:**
   ```bash
   dotnet build
   ```

4. **Run the API:**
   ```bash
   dotnet run
   ```

   The API will be available at:
   - HTTP: `http://localhost:5000`
   - HTTPS: `https://localhost:7084`
   - Swagger UI: `https://localhost:7084/swagger`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd OTTPlatform/ott-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

### Quick Start

1. **Start the backend API** (in one terminal):
   ```bash
   cd OTTPlatform/OTTPlatform.API
   dotnet run
   ```

2. **Start the frontend** (in another terminal):
   ```bash
   cd OTTPlatform/ott-frontend
   npm start
   ```

3. **Access the application** at `http://localhost:3000`

4. **Register a new account** or use the sample data pre-loaded in the database

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/validate` - Validate JWT token

### Content Management
- `GET /api/content` - Get all content
- `GET /api/content/featured` - Get featured content
- `GET /api/content/{id}` - Get content by ID
- `GET /api/content/search?q={query}` - Search content
- `GET /api/content/history` - Get user watch history
- `POST /api/content/watch-progress` - Update watch progress
- `POST /api/content/{id}/favorite` - Toggle favorite status
- `GET /api/content/favorites` - Get user favorites

## Sample Data

The application comes pre-loaded with sample content:

1. **The Matrix** (1999) - Action/Sci-Fi Movie
2. **Stranger Things** (2016) - Drama/Fantasy/Horror TV Show
3. **Breaking Bad** (2008) - Crime/Drama/Thriller Series

Each content item includes:
- Title, description, and metadata
- Placeholder thumbnails and video URLs
- IMDB ratings and cast information
- Genre classifications

## Configuration

### Backend Configuration (appsettings.json)
```json
{
  "JwtSettings": {
    "SecretKey": "Your-Secret-Key-Here",
    "Issuer": "OTTPlatform",
    "Audience": "OTTPlatform",
    "ExpireMinutes": "60"
  }
}
```

### Frontend Configuration
The frontend automatically connects to the backend API at `https://localhost:7084/api`. Update the `API_URL` in `src/services/api.ts` if running on different ports.

## Features in Detail

### User Authentication
- JWT-based authentication with secure token storage
- Password hashing with SHA256
- Protected routes and API endpoints
- Automatic token refresh and logout on expiration

### Content Management
- Support for Movies, TV Shows, Documentaries, and Series
- Rich metadata including ratings, cast, genres, and descriptions
- Thumbnail and video URL management
- Content categorization and filtering

### Video Streaming
- HTML5 video player with ReactPlayer
- Progress tracking and resume functionality
- Responsive video player with full controls
- Support for multiple video formats

### User Features
- Personal favorites list
- Watch history with progress tracking
- User profile management
- Search and discovery

## Development

### Adding New Features

1. **Backend**: Create new controllers, services, and models in the appropriate directories
2. **Frontend**: Add new components, pages, and services following the existing patterns
3. **Database**: Update the DbContext and create new entities as needed

### Code Style
- **Backend**: Follow C# naming conventions and use async/await patterns
- **Frontend**: Use TypeScript with strict typing and functional components with hooks
- **Styling**: Use styled-components with the theme system

## Production Deployment

### Backend Deployment
1. Update connection strings for production database
2. Configure environment-specific settings
3. Set up HTTPS certificates
4. Deploy to cloud platform (Azure, AWS, etc.)

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy static files to CDN or web server
3. Configure environment variables for API endpoints
4. Set up domain and SSL certificates

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by modern streaming platforms like Netflix and Disney+
- Built with modern web development best practices
- Utilizes open-source libraries and frameworks