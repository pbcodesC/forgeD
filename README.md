# ForgeD

ForgeD is a premium dark-themed document conversion landing page and utility interface built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons. It presents a polished SaaS-style experience for document tools such as PDF conversion, compression, merging, and rotating.

## Screenshots

Recommended screenshots for portfolio use:

- Home page hero and premium dark theme
- Tools grid and utility cards
- Responsive mobile layout preview

> Add screenshots to the docs/ folder before publishing the repository.

## Features

- Premium dark UI with a modern brown-black palette
- Fast, minimal landing page for a document platform
- Responsive layout for mobile, tablet, laptop, and desktop
- Motion-enhanced cards, buttons, and navigation
- Clean utility pages for core document workflows

## Tech Stack

**Frontend:**
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router

**Backend:**
- FastAPI
- Python
- Pillow (image processing)
- ReportLab (PDF generation)
- Uvicorn (ASGI server)

## Installation

### Frontend Setup

1. Clone the repository
2. Install frontend dependencies:
   ```bash
   npm install
   ```

### Backend Setup

1. Install backend dependencies:
   ```bash
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

## Running Locally

### Option 1: Frontend Only (UI Demo)

Start the frontend development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Option 2: Full Stack (Frontend + Backend)

#### Terminal 1: Start the Backend

```bash
cd backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

The backend will be available at `http://localhost:8000`.

#### Terminal 2: Start the Frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

Visit `http://localhost:5173/tool/image-to-pdf` and test the complete conversion workflow:

1. Click "Browse File" and select a JPG, JPEG, or PNG image
2. Click "Convert" to upload and process the image
3. Once complete, click "Download Result" to download the generated PDF

### Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Folder Structure

```text
src/                   # Frontend React app, pages, and UI logic
public/                # Static assets (logo mark, favicon)
backend/               # FastAPI backend for document conversion
  ├── main.py         # FastAPI app with CORS configuration
  ├── routes/         # API endpoint handlers
  │   └── image_to_pdf.py  # Image-to-PDF conversion endpoint
  ├── uploads/        # Temporary upload storage (auto-created)
  ├── outputs/        # Generated PDF output storage
  └── requirements.txt # Backend dependencies
node_modules/         # Frontend dependencies
dist/                 # Production build output (ignored by git)
```

## API Documentation

### Image to PDF Conversion

**Endpoint:** `POST /api/image-to-pdf`

**Description:** Converts an uploaded image (JPG, JPEG, PNG) to a PDF file.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Parameter: `file` (UploadFile)

**Accepted Formats:**
- JPG / JPEG
- PNG
- Maximum file size: 10 MB

**Response:**
- Success (200): Returns the generated PDF file for download
- Bad Request (400): Invalid file type or empty upload
- Server Error (500): Conversion failed

**Example using cURL:**
```bash
curl -X POST -F "file=@image.jpg" http://localhost:8000/api/image-to-pdf -o output.pdf
```

**Example using Python:**
```python
import requests

with open('image.jpg', 'rb') as f:
    files = {'file': f}
    response = requests.post('http://localhost:8000/api/image-to-pdf', files=files)
    
    if response.status_code == 200:
        with open('output.pdf', 'wb') as out:
            out.write(response.content)
```

## Features

- Premium dark UI with a modern brown-black palette
- Fast, minimal landing page for a document platform
- Responsive layout for mobile, tablet, laptop, and desktop
- Motion-enhanced cards, buttons, and navigation
- Clean utility pages for core document workflows
- Real Image-to-PDF conversion powered by FastAPI backend
- CORS-enabled for frontend-backend communication
- Real-time progress indication during conversion

## Future Enhancements

- Implement PDF-to-Word conversion endpoint
- Add Word-to-PDF conversion endpoint
- Implement PDF compression with quality settings
- Add image compression with format options
- Build PDF merge functionality
- Build PDF split functionality
- Add PDF rotation endpoint
- Implement PDF watermarking
- Add drag-and-drop file upload support
- Build user authentication and dashboards
- Add conversion history and batch processing
- Implement progress streaming with WebSockets
- Add analytics and usage insights
- Support for additional image formats (BMP, TIFF, WebP)

## Testing the Image-to-PDF Feature

1. **Start both servers** (see Running Locally section)
2. **Navigate to:** `http://localhost:5173/tool/image-to-pdf`
3. **Upload a test image:**
   - Click "Browse File" button
   - Select a JPG, JPEG, or PNG image from your device
4. **Convert:**
   - Click the "Convert" button
   - Watch the progress bar indicate conversion status
5. **Download:**
   - Once complete, the "Download Result" button will be enabled
   - Click it to download the generated PDF

## Troubleshooting

**Backend not connecting:**
- Ensure the backend server is running on `http://localhost:8000`
- Check that port 8000 is not blocked by a firewall
- Verify CORS configuration in `backend/main.py`

**File upload fails:**
- Check file size (max 10 MB)
- Ensure file format is JPG, JPEG, or PNG
- Check backend logs for detailed error messages

**PDF generation issues:**
- Verify Pillow and ReportLab are installed
- Check the `backend/outputs/` folder for generated files
- Review backend console output for specific errors

## Author

ForgeD is a portfolio-style frontend project created to showcase a polished modern SaaS interface and responsive React UI design.
