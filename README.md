🛒 Shop App (Node.js + Docker + Kubernetes)

A simple e-commerce backend application built using Node.js, containerized with Docker, and deployed on Kubernetes (Minikube).

---

🚀 Features

- 🧑‍💻 Node.js Express server
- 🐳 Docker containerization
- ☸️ Kubernetes deployment
- 🌐 Exposed using NodePort service
- 🛒 Basic shop UI with cart counter
- 📦 REST API for products

---

🏗️ Project Architecture

User → Kubernetes Service → Pods → Docker Container → Node.js App

---

📁 Project Structure

shop-app/
│
├── server.js
├── package.json
├── Dockerfile
├── deployment.yml
├── service.yml
└── README.md

---

⚙️ Setup & Run Locally

1️⃣ Install Dependencies

npm install

2️⃣ Run App

node server.js

Open:

http://localhost:3000

---

🐳 Docker Setup

Build Image

docker build -t shop-app .

Run Container

docker run -p 3000:3000 shop-app

---

☸️ Kubernetes (Minikube)

Start Minikube

minikube start

Use Minikube Docker

minikube docker-env | Invoke-Expression

Build Image

docker build -t shop-app .

Deploy

kubectl apply -f deployment.yml
kubectl apply -f service.yml

Access App

minikube service shop-service

---

🔍 API Endpoints

Method| Endpoint| Description
GET| "/"| Home page UI
GET| "/products"| Get product list

---

🧰 Tech Stack

- Node.js
- Express.js
- Docker
- Kubernetes
- Minikube
- kubectl

---

🎯 Learning Outcomes

- Containerizing applications using Docker
- Deploying apps on Kubernetes
- Managing services and pods
- Understanding DevOps workflow

---

🚀 Future Improvements

- 🔐 User authentication
- 🗄️ Database (MongoDB)
- ⚛️ React frontend
- 💳 Payment integration
- ☁️ Cloud deployment (AWS/GCP)

---

👨‍💻 Author

Vikas Yadav

---

⭐ Support

If you like this project, give it a ⭐ on GitHub!
