# React + Vite + shadcn/ui Starter Template

A modern React starter template built with Vite, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Features

- ⚡️ **Vite** - Fast build tool and development server
- ⚛️ **React 18** - Latest React with hooks support
- 🎯 **TypeScript** - Type safety and better developer experience
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧩 **shadcn/ui** - Beautifully designed components built with Radix UI
- �️ **PostgreSQL Database** - Full database integration with Supabase
- 📦 **Path Mapping** - Clean imports with `@/` prefix

## 📦 Included shadcn/ui Components

- Button
- Card
- Input
- Label
- Badge
- Dialog
- And more...

## 🗄️ Database Setup

This project uses PostgreSQL database with Supabase for data management.

### Quick Setup (Windows)

1. **Install PostgreSQL** from https://www.postgresql.org/download/
2. **Run the database setup script**:
   ```bash
   setup_database_custom.bat
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser** and go to `http://localhost:3004`

### Manual Setup

1. **Install PostgreSQL** and create database `cafe_management`
2. **Configure environment variables** in `.env.local`
3. **Run the SQL setup script**:
   ```bash
   "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d cafe_management -f database_setup.sql
   ```
4. **Start the development server**

### Sample Login Credentials

| Role | Email | Password | Access |
|------|-------|----------|---------|
| **Admin** | `admin@dbu.edu.et` | `admin123` | Full system access |
| **Cashier** | `cashier@dbu.edu.et` | `cashier123` | POS & payments |
| **Kitchen** | `kitchen@dbu.edu.et` | `kitchen123` | Order management |
| **Student** | `abebe@dbu.edu.et` | `student123` | Menu browsing & orders |

For detailed setup instructions, see [`DATABASE_README.md`](DATABASE_README.md).

## 🛠️ Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up the database**

   ```bash
   # Windows
   setup_database.bat

   # Linux/Mac
   chmod +x setup_database.sh && ./setup_database.sh
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**

   Navigate to `http://localhost:3004` and login with the sample credentials above.

5. **Build for production**

   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/
│   └── ui/              # shadcn/ui components
├── lib/
│   └── utils.ts         # Utility functions
├── App.tsx              # Main application component
├── index.css            # Global styles with Tailwind
└── main.tsx             # Application entry point
```

## 🎨 Customization

### Adding New shadcn/ui Components

This template is pre-configured with shadcn/ui. You can add more components by creating them in the `src/components/ui/` directory.

### Tailwind Configuration

The Tailwind configuration is set up with shadcn/ui color variables. You can customize colors and other design tokens in:

- `tailwind.config.js` - Tailwind configuration
- `src/index.css` - CSS custom properties for themes

### TypeScript Configuration

Path mapping is configured for clean imports:

```typescript
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

## 🌗 Dark Mode

The template includes dark mode support through Tailwind's `dark:` classes and CSS custom properties.

## 📚 Learn More

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

**⚡ Powered by [Dala](https://dala.gebeya.com)** - The AI-powered web development platform that helps you build full-stack applications faster.

---

## 🤖 What is Dala?

**[Gebeya Dala](https://dala.gebeya.com)** is an intelligent web development platform that accelerates your React development workflow. Build, preview, and deploy web applications, and instant development environments.

🔗 **Try Dala:** [dala.gebeya.com](https://dala.gebeya.com)

### Why Use Dala?

- **AI-Powered Development** - Get intelligent code suggestions and automated component generation
- **Instant Preview** - See your changes live in real-time sandbox environments
- **Zero Setup** - No local environment configuration needed
- **Collaborative** - Build and share projects with your team
- **Deployment Ready** - One-click deployment to production

---

Built with ❤️ by the Dala team to help developers build faster and smarter.
"# Cafe_Management_System" 
