FROM python:3.12-slim

WORKDIR /app

ENV PRESENCE_HOST=0.0.0.0 \
    PORT=8000 \
    PRESENCE_DB=/app/data/presence.sqlite3

COPY server.py schema.sql app.js index.html styles.css ./

EXPOSE 8000

CMD ["python", "server.py"]
