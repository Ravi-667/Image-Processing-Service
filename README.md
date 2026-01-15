# Image Processing Service

A backend image processing service similar to Cloudinary, providing user authentication, image upload, transformation operations, and efficient retrieval mechanisms.

## Features

- ✨ User Authentication (JWT-based)
- 📤 Image Upload to Google Cloud Storage
- 🎨 Image Transformations (resize, crop, rotate, filters, etc.)
- 🔒 Secure with rate limiting
- 📊 Image metadata extraction
- 🚀 RESTful API

## Technology Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB (with Mongoose)
- **Authentication**: JWT
- **Image Processing**: Sharp
- **Cloud Storage**: Google Cloud Storage
- **Security**: Helmet, CORS, Rate Limiting

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ravi-667/Image-Processing-Service.git
   cd Image-Processing-Service
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```
   
   Update the following variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secure random string
   - `GCS_PROJECT_ID`: Your Google Cloud Project ID
   - `GCS_BUCKET_NAME`: Your GCS bucket name
   - `GCS_KEY_FILE`: Path to your GCS service account key file

4. **Set up MongoDB**
   
   Install MongoDB locally or use MongoDB Atlas (cloud):
   - **Local**: [Install MongoDB](https://docs.mongodb.com/manual/installation/)
   - **Cloud**: Create free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

5. **Set up Google Cloud Storage**
   
   - Create a GCP project
   - Create a storage bucket
   - Create a service account with Storage Admin permissions
   - Download the service account key JSON file
   - Update the `GCS_KEY_FILE` path in `.env`

## Running the Application

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the PORT specified in `.env`)

## API Endpoints

### Authentication

#### Register a new user
```http
POST /api/register
Content-Type: application/json

{
  "username": "user1",
  "email": "user@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/login
Content-Type: application/json

{
  "username": "user1",
  "password": "password123"
}
```

### Image Management (Requires Authentication)

#### Upload an image
```http
POST /api/images
Authorization: Bearer <your-jwt-token>
Content-Type: multipart/form-data

[image file in 'image' field]
```

#### Get all images (paginated)
```http
GET /api/images?page=1&limit=10
Authorization: Bearer <your-jwt-token>
```

#### Get a specific image
```http
GET /api/images/:id
Authorization: Bearer <your-jwt-token>
```

#### Delete an image
```http
DELETE /api/images/:id
Authorization: Bearer <your-jwt-token>
```

### Image Transformation

#### Transform an image
```http
POST /api/images/:id/transform
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "transformations": {
    "resize": {
      "width": 800,
      "height": 600
    },
    "crop": {
      "width": 400,
      "height": 400,
      "x": 0,
      "y": 0
    },
    "rotate": 90,
    "format": "webp",
    "filters": {
      "grayscale": true,
      "sepia": false
    }
  }
}
```

## Available Transformations

- **Resize**: Change image dimensions
- **Crop**: Extract a portion of the image
- **Rotate**: Rotate image by degrees
- **Flip**: Vertical flip
- **Flop**: Horizontal flip (mirror)
- **Watermark**: Add text/image watermark
- **Compress**: Adjust image quality
- **Format Conversion**: Convert between JPEG, PNG, WebP, GIF
- **Filters**: Grayscale, Sepia, Blur, Sharpen

## Testing

Run tests with:
```bash
npm test
```

## Project Status

### ✅ Phase 1: Authentication (Completed)
- User registration and login
- JWT-based authentication
- Secure password hashing

### 🚧 Phase 2: Image Upload & Storage (In Progress)
- Cloud storage integration
- Image upload endpoints
- Metadata extraction

### 📋 Phase 3: Image Transformation (Planned)
- Transformation service
- Multiple transformation support

### 📋 Phase 4: Performance & Security (Planned)
- Rate limiting
- Caching
- Error handling

### 📋 Phase 5: Testing & Documentation (Planned)
- Comprehensive test suite
- API documentation

## Development Notes

**Note**: If MongoDB is not running, the server will still start but authentication endpoints won't work. Make sure MongoDB is running before testing.

## License

ISC

## Author

Ravi Keservani