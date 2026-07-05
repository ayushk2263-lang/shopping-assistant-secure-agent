# 🛒 SecureCart AI

An AI-powered shopping assistant that enables users to securely view their cart, redeem discount coupons, and complete checkout through natural language conversations.

Built using **Google Agent Development Kit (ADK)**, **Gemini**, **FastAPI**, **Next.js**, and **TypeScript**.

---

# 🚀 Live Demo

🌐 **Application:** https://securecart-ai.vercel.app

---

# ✨ Features

## 🤖 AI Shopping Assistant

- View shopping cart using natural language
- Apply discount coupons securely
- Complete AI-assisted checkout
- Real-time AI responses using Server-Sent Events (SSE)

## 🛒 Smart Shopping Cart

- Live cart synchronization
- Manual quantity controls (+ / −)
- Remove cart items
- Dynamic order summary
- Automatic tax and shipping calculation

## 🎟 Coupon System

- AI-assisted coupon redemption
- Instant discount calculation
- Invalid coupon detection
- Real-time order summary updates

## 🔒 Security Dashboard

- Cart integrity verification
- Coupon validation
- Secure checkout workflow
- Session validation
- Tool execution monitoring

## 📊 AI Status

- Connected
- Busy
- Retrying
- Offline

## 📱 Responsive Design

- Desktop
- Tablet
- Mobile

---

# 🏗 Architecture

```
Frontend (Next.js + React)
        │
        ▼
Next.js API Route (/api/chat)
        │
        ▼
FastAPI Backend
        │
        ▼
Google ADK Agent
        │
        ▼
Gemini Flash
        │
        ▼
Shopping Tools
├── View Cart
├── Apply Coupon
└── Checkout
```

---

# 🛠 Tech Stack

### Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS

### Backend

- FastAPI
- Python
- Google Agent Development Kit (ADK)
- Google Gemini Flash

### Deployment

- Vercel
- Render

---

# 🤖 AI Capabilities

The assistant understands commands like:

```text
Show my cart

What is in my cart?

Apply discount code WELCOME50

Checkout my cart
```

---

# 🔄 Shopping Workflow

```text
View Cart
      │
      ▼
Apply Coupon
      │
      ▼
Review Order
      │
      ▼
Secure Checkout
```

---

# 🔐 Security Features

- AI tool sandboxing
- Coupon validation
- Secure checkout workflow
- Session integrity verification
- Real-time AI status monitoring
- Friendly error handling for API failures

---

# ⚙️ Local Setup

## Clone the Repository

```bash
git clone https://github.com/ayushk2263-lang/shopping-assistant-secure-agent.git

cd shopping-assistant-secure-agent
```

### Backend

```bash
pip install -r requirements.txt
```

Create a `.env` file:

```env
GOOGLE_API_KEY=your_api_key
```

Run:

```bash
uvicorn app.fast_api_app:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

---

# 🚀 Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **AI Model:** Gemini Flash
- **Communication:** Server-Sent Events (SSE)

---

# 🚀 Future Improvements

- Persistent user authentication
- Payment gateway integration
- Personalized product recommendations
- Order history
- Voice-enabled shopping assistant
- Multi-language support

---

⭐ If you found this project interesting, consider giving it a star!
