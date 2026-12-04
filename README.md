<div align="center">
  <p align="center">
  <img src="./assets/imagelore-logo.svg" alt="ImageLore" width="450" />
</p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-18-339933?logo=node.js&logoColor=white" alt="Node.js" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express" /></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white" alt="MongoDB" /></a>
  <a href="https://deepmind.google/technologies/gemini/"><img src="https://img.shields.io/badge/Gemini-AI-8E44AD?logo=google&logoColor=white" alt="Gemini" /></a>
  <a href="https://developers.cloudflare.com/workers-ai/models/flux-2-klein-4b/"><img src="https://img.shields.io/badge/Cloudflare_Workers_AI-FLUX.2_Klein-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers AI" /></a>
</div>

> AI-powered image generation, analysis, and voice narration platform

ImageLore is a full-stack web application that harnesses the power of multiple AI models to create, describe, and narrate images. Generate stunning visuals from text prompts, analyze uploaded images with detailed descriptions, listen to voice narrations of your images, and chat with an AI academic assistant all in one place.

---





## Demo

### Overview
https://github.com/user-attachments/assets/cca1673c-a039-41b5-9358-540480af3f89


### Text to Image


https://github.com/user-attachments/assets/ff7f205d-6291-4b56-abaf-23bd09e0a24b



### Image to Text



https://github.com/user-attachments/assets/7baf9754-1cfc-4a50-82ab-c6c0cc074fc9



### Image to Voice


https://github.com/user-attachments/assets/49e2537a-41d0-44d0-8c7a-992208ebdaaa








---

## Features

- **Text-to-Image Generation** — Turn your words into visuals using FLUX.2 Klein via Cloudflare Workers AI
- **Image-to-Description** — Upload any image and receive a detailed AI-powered description via Google Gemini 2.5 Flash
- **Image-to-Voice** — Generate natural-sounding voice narrations of your images using Kokoro TTS
- **Askademia** — AI academic assistant powered by Gemini for help with Math, Science, History, and more
- **User Authentication** — Secure signup, login, and JWT-based session management
- **Password Recovery** — Forgot password flow with OTP verification sent via email
- **Personal Gallery** — Save, view, and manage your generated images in a private collection
- **Responsive Design** — Built with Tailwind CSS and Framer Motion animations for a smooth experience

---

## Tech Stack

| Layer           | Technology                                                      |
| --------------- | --------------------------------------------------------------- |
| **Frontend**    | React 19, Vite 5, Tailwind CSS 3, Framer Motion, React Router 7 |
| **Backend**     | Node.js, Express 5, Mongoose, JWT (jsonwebtoken), Bcrypt        |
| **Database**    | MongoDB                                                         |
| **AI APIs**     | Cloudflare Workers AI (FLUX.2 Klein), Google Gemini, Kokoro TTS |
| **Auth**        | JWT-based authentication with OTP email verification            |
| **Email**       | Nodemailer (Gmail SMTP)                                         |
| **File Upload** | Multer (memory & disk storage)                                  |

---

## Architecture

```
┌─────────────┐     ┌──────────────────────────────────┐
│   Browser    │────▶│        Express Server (:5000)     │
│  (React SPA) │     │  ┌────────────────────────────┐  │
└─────────────┘     │  │  /api/auth                  │  │
                    │  │  /api/images                │  │
                    │  │  /api/askbot                │  │
                    │  │  /api/gallery               │  │
                    │  │  /uploads (static)          │  │
                    │  └────────────────────────────┘  │
                    │         │                        │
                    │         ▼                        │
                    │  ┌────────────┐  ┌────────────┐ │
                    │  │  MongoDB   │  │  AI APIs   │ │
                    │  │  (Mongoose)│  │  Gemini    │ │
                    │  │            │  │  Cloudflare│ │
                    │  │            │  │  FLUX.2    │ │
                    │  │            │  │  Kokoro TTS│ │
                    │  └────────────┘  └────────────┘ │
                    └──────────────────────────────────┘
```

---

## Folder Structure

```
├── client/                         # React frontend (Vite)
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── react.svg
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ScrollToTop.jsx
│   │   ├── Pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Imagecreation.jsx
│   │   │   ├── Askademia.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Forgotpassword.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── server/                         # Express backend
│   ├── middlewares/
│   │   └── authenticate.js
│   ├── models/
│   │   └── person.js
│   ├── Routes/
│   │   ├── Auth.js
│   │   ├── askbot.js
│   │   ├── imagecreation.js
│   │   └── imageGallery.js
│   ├── uploads/
│   │   └── generated-images/       # User-generated images
│   ├── index.js
│   ├── .env                        # Environment variables (NOT tracked)
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** or **yarn** or **pnpm**
- **MongoDB** instance (local or Atlas)
- **API keys** for:
  - [Google Gemini API](https://aistudio.google.com/)
  - [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/models/flux-2-klein-4b/) (account ID and API token)
  - Gmail App Password (for email sending)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/harysri/Imagelore.git
   cd Imagelore
   ```

2. **Install server dependencies**

   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the `server/` directory:

   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
   CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
   GEMINI_API_KEY=your_google_gemini_api_key
   EMAIL_USER=your_email@gmail.com
   EMAIL_APP_PASSWORD=your_gmail_app_password
   ```

4. **Install client dependencies**

   ```bash
   cd ../client
   npm install
   ```

5. **Start the backend server**

   ```bash
   # From server/ directory
   npm start
   # or
   nodemon index.js
   ```

6. **Start the frontend dev server**

   ```bash
   # From client/ directory
   npm run dev
   ```

7. **Open in browser**

   Navigate to `http://localhost:5173`

---

## Environment Variables

| Variable                 | Description                                             | Required |
| ------------------------ | ------------------------------------------------------- | -------- |
| `PORT`                   | Server port (default: 5000)                             | No       |
| `MONGODB_URI`            | MongoDB connection string                               | Yes      |
| `JWT_SECRET`             | Secret key for signing JWT tokens                       | Yes      |
| `CLOUDFLARE_ACCOUNT_ID`  | Cloudflare account ID for image generation              | Yes      |
| `CLOUDFLARE_API_TOKEN`   | Cloudflare API token for image generation               | Yes      |
| `CLOUDFLARE_IMAGE_MODEL` | Cloudflare image model ID (defaults to FLUX.2 klein 4B) | No       |
| `GEMINI_API_KEY`         | Google Gemini API key                                   | Yes      |
| `EMAIL_USER`             | Gmail address for sending emails                        | Yes      |
| `EMAIL_APP_PASSWORD`     | Gmail App Password (not regular pwd)                    | Yes      |

---

## Usage

### Generate an Image

1. Navigate to the **Image Creation** page
2. Enter a text prompt (e.g., "A serene mountain landscape at sunset")
3. Click **Generate** — within seconds you'll receive an AI-generated image
4. Save it to your gallery or download it

### Describe an Image

1. Go to the **Image Creation** page
2. Upload an image file (JPG, PNG, WebP, HEIC)
3. The AI will generate a detailed description of the image content

### Listen to Image Narration

1. Upload an image on the **Image Creation** page
2. Click **Voice Narration** to hear the image described aloud
3. The system uses Gemini for description and Kokoro TTS for natural voice synthesis

### Chat with Askademia

1. Navigate to the **Askademia** page
2. Ask academic questions (Math, Science, History, etc.)
3. Get detailed AI-powered answers powered by Google Gemini

### Manage Your Gallery

1. Sign up or log in to your account
2. Save generated images to your personal gallery
3. View, browse, and delete images from your collection

---

## API Documentation

### Authentication

| Method | Endpoint                   | Description          |
| ------ | -------------------------- | -------------------- |
| POST   | `/api/auth/signup`         | Register new user    |
| POST   | `/api/auth/login`          | Log in existing user |
| GET    | `/api/auth/profile`        | Get user profile     |
| POST   | `/api/auth/send-otp`       | Send OTP for reset   |
| POST   | `/api/auth/verify-otp`     | Verify OTP code      |
| POST   | `/api/auth/reset-password` | Reset password       |

### Image Operations

| Method | Endpoint                     | Description              |
| ------ | ---------------------------- | ------------------------ |
| POST   | `/api/images/generate-image` | Generate image from text |
| POST   | `/api/images/describe-image` | Describe uploaded image  |
| POST   | `/api/images/image-to-voice` | Generate voice narration |

### Gallery

| Method | Endpoint                        | Description           |
| ------ | ------------------------------- | --------------------- |
| POST   | `/api/gallery/save-image`       | Save image to gallery |
| GET    | `/api/gallery/saved-images`     | Get user's gallery    |
| DELETE | `/api/gallery/saved-images/:id` | Delete saved image    |

### Askademia

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | `/api/askbot/chat` | Send chat message |

---

## Roadmap

- [ ] Multi-model image generation (DALL-E, Midjourney alternatives)
- [ ] Image-to-image style transfer
- [ ] Batch image generation
- [ ] Image history and versioning
- [ ] Share images with public links

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Author

**Srihari Satheeshan**

- GitHub: [@harysri](https://github.com/harysri)
- Email: [sriharisatheeshan820@gmail.com](mailto:sriharisatheeshan820@gmail.com)

---

## Acknowledgements

- [Google Gemini API](https://ai.google.dev/) for image analysis and chat
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/models/flux-2-klein-4b/) for FLUX.2 Klein image generation
- [Kokoro TTS](https://github.com/remsky/Kokoro-FastAPI) for text-to-speech
- [MongoDB](https://www.mongodb.com/) for database
- [React](https://react.dev/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/) for the frontend
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide React](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/) for icons
