# 📚 Book Store OTEL App with Observability

## 🚀 Overview
This project demonstrates a **3-tier Book Store application** with full observability using:

- Node.js (Backend API)
- PostgreSQL (Database)
- OpenTelemetry (Tracing + Metrics + Logs)
- Prometheus (Metrics)
- Loki (Logs)
- Tempo (Tracing)
- Grafana (Visualization)

---

## 🏗 Architecture

Client → Node.js → PostgreSQL  
           ↓  
     OpenTelemetry  
           ↓  
Prometheus | Loki | Tempo  
           ↓  
        Grafana  

---

## ⚙️ Features

- 📚 Book management APIs
- 🛒 Order system
- 📊 Metrics monitoring
- 🔍 Distributed tracing
- 📜 Structured logging

---

## 🛠 Setup Instructions

### 1. Clone Repo
```bash
git clone https://github.com/yourusername/bookstore-otel.git
cd bookstore-otel