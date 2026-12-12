# Nethravathi D - Personal Portfolio Website

A modern, responsive, premium personal portfolio website designed for **Nethravathi D**, a 4th Year B.E. Computer Science & Engineering Student at **T. John Institute of Technology**.

Built using **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## 🛠️ Main Technologies Used

- **React 18**: UI component architecture
- **Vite 6**: Lightning-fast dev server and production builder
- **Tailwind CSS v4**: Styling, glassmorphism, responsive utilities, dark theme
- **Framer Motion**: Smooth entrance animations, hover micro-interactions, mobile drawer transitions
- **Lucide React**: Modern iconography

---

## 🚀 How to Run the Project

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Local Development Server

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173/`.

### 3. Build for Production

```bash
npm run build
```

The optimized production bundle will be generated in the `dist/` directory.

---

## ⚙️ How to Update Portfolio Content & Placeholders

All website text, personal information, social media links, projects, skills, experience, education, and achievements are centralized in a single configuration file:

📁 **`src/data/portfolioData.js`**

### Information to Replace / Customize:

1. **Social Links & Email**:
   - Open `src/data/portfolioData.js`
   - Update `socialLinks`:
     - `github`: Replace `"https://github.com/"` with your actual GitHub profile URL
     - `linkedin`: Replace `"https://linkedin.com/in/"` with your actual LinkedIn profile URL
     - `email`: Replace `"mailto:nethravathi.d.dev@example.com"` with your actual email address
     - `emailRaw`: Replace `"nethravathi.d.dev@example.com"` with your raw email text

2. **Resume PDF**:
   - Save your resume PDF file as **`resume.pdf`** inside the **`public/`** folder (`public/resume.pdf`).
   - The "View Resume" and "Download Resume" buttons on the website will automatically download or view `public/resume.pdf`.

3. **Project URLs**:
   - In `src/data/portfolioData.js`, update `githubUrl` and `liveUrl` for any of the 7 projects when you host them or upload repositories.
