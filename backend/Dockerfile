FROM python:3.12-slim

# libmagic + yara system libs are needed from Module 5/9 onward; included
# now so the image doesn't need rebuilding when those modules land.
RUN apt-get update && apt-get install -y --no-install-recommends \
    libmagic1 \
    libyara-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN useradd --create-home appuser && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
