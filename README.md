# DevKie CMS

> A modern, open-source portfolio builder and Content Management System (CMS) designed specifically for developers.

DevKie CMS is an open-source, highly customizable platform built to help developers create, manage, and showcase their portfolios with ease. It features a real-time visual block editor, direct GitHub repository imports for your projects, and seamless deployment. 

## ✨ Features

- **Visual Block Editor**: Easily reorder, edit, and customize sections like Hero, About, Tech Stack, Projects, and Contact dynamically.
- **GitHub Integration**: Import your existing GitHub repositories directly into your portfolio with one click.
- **Dynamic Theming**: Support for glassmorphism, dynamic gradients, and modern dark mode UI.
- **Firebase Backend**: Real-time database and storage powered by Firebase for fast and secure data management.
- **Responsive Design**: Looks stunning on desktops, tablets, and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend / Database**: [Firebase](https://firebase.google.com/) (Firestore, Storage, Admin SDK)

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js 18+ installed
- A Firebase project setup (Web App & Service Account)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Iki2a/DevkieCMS.git
   cd DevkieCMS
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or yarn install / pnpm install
   ```

3. **Set up Environment Variables:**
   Rename `.env.local.example` to `.env.local` and fill in your Firebase credentials.
   ```bash
   cp .env.local.example .env.local
   ```
   *Note: You can find the Client Variables in your Firebase Project Settings -> General -> Web App. The Admin SDK Variables can be generated via Project Settings -> Service Accounts -> Generate new private key.*

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the App:**
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.
   Navigate to `/admin` to access the CMS editor.

## 📦 Deployment

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com).
1. Push your code to a GitHub repository.
2. Import the repository in Vercel.
3. Add all the Environment Variables from `.env.local` into the Vercel project settings.
4. Click Deploy!

## 🤝 Contributing

Contributions are always welcome! Whether it's fixing a bug, adding a new feature, or improving documentation.
1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
