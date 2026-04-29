# My Portfolio

A simple and elegant React portfolio website with a clean navigation bar.

## Features

- **Simple Navigation Bar**: Easy navigation between different sections
- **Responsive Design**: Works great on all screen sizes
- **Home Page**: Eye-catching hero section with call-to-action
- **About Section**: Showcase your skills and background
- **Projects Section**: Display your projects with technologies used
- **Contact Form**: Simple contact form for visitors to reach out

## Pages

1. **Home**: Hero section with introduction
2. **About**: Personal information and skills
3. **Projects**: Showcase your projects
4. **Contact**: Contact form for inquiries

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Customization

### Update Your Information

1. **Home Page** - Edit `src/components/Home.js`:
   - Change "Pragya" to your name
   - Update the subtitle and description

2. **About Page** - Edit `src/components/About.js`:
   - Add your skills to the skills list
   - Update the about description

3. **Projects Page** - Edit `src/components/Projects.js`:
   - Add your actual projects in the projects array
   - Include project titles, descriptions, and technologies

4. **Contact Page** - Edit `src/components/Contact.js`:
   - Form is ready to accept submissions
   - You can integrate with a backend service later

### Customize Colors

Edit `src/styles/Navbar.css` and other CSS files to change the color scheme. The primary color is currently `#667eea` with accent `#764ba2`.

## Build for Production

```bash
npm build
```

This creates an optimized production build in the `build` folder.

## File Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Projects.js
│   │   └── Contact.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Navbar.css
│   │   ├── Home.css
│   │   ├── About.css
│   │   ├── Projects.css
│   │   └── Contact.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Tips for Further Enhancement

1. Add smooth scrolling
2. Implement actual contact form submission (using a service like EmailJS)
3. Add animations and transitions
4. Add a dark mode toggle
5. Connect to social media links
6. Add a blog section
7. Include a resume/CV download

## License

Free to use and modify for your personal portfolio.
