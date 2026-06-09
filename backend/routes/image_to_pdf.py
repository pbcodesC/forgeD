from io import BytesIO
from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile, status
from fastapi.responses import FileResponse
from PIL import Image, ImageOps
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

router = APIRouter(prefix="/api/image-to-pdf", tags=["image-to-pdf"])

BASE_DIR = Path(__file__).resolve().parents[1]
OUTPUT_DIR = BASE_DIR / "outputs"
OUTPUT_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}
MAX_FILE_SIZE = 10 * 1024 * 1024


@router.post("")
async def convert_image_to_pdf(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="Please select an image file to convert.")

    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Only JPG, JPEG, and PNG files are supported.")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    if len(image_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File is too large. Please upload an image smaller than 10 MB.")

    try:
        image = ImageOps.exif_transpose(Image.open(BytesIO(image_bytes))).convert("RGB")
        width_px, height_px = image.size

        if width_px <= 0 or height_px <= 0:
            raise ValueError("The uploaded image is invalid.")

        dpi = 300
        width_pt = width_px / dpi * 72
        height_pt = height_px / dpi * 72

        buffer = BytesIO()
        pdf_canvas = canvas.Canvas(buffer, pagesize=(width_pt, height_pt))
        pdf_canvas.drawImage(BytesIO(image_bytes), 0, 0, width=width_pt, height=height_pt)
        pdf_canvas.showPage()
        pdf_canvas.save()

        pdf_bytes = buffer.getvalue()
        output_file = OUTPUT_DIR / f"forged-{uuid4().hex}.pdf"
        output_file.write_bytes(pdf_bytes)

        return FileResponse(
            path=output_file,
            media_type="application/pdf",
            filename=output_file.name,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Conversion failed. Please try another image.") from exc
