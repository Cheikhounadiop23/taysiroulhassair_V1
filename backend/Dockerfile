FROM python:3.11-slim

# Create a non-root user for security
RUN groupadd -r taysir && useradd -m -r -g taysir taysir

WORKDIR /app

# Install system dependencies required for psycopg2 or other packages if needed
# RUN apt-get update && apt-get install -y libpq-dev gcc && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

# Copy source code
COPY . .

# Ensure correct permissions
RUN chown -R taysir:taysir /app

# Switch to non-root user
USER taysir

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
