# English Janala - Professional Portfolio

A modern, responsive portfolio website for an English teacher built with React, Tailwind CSS, and AOS animations.

## 🚀 Features

### ✨ **Modern React Architecture**

- **Component-Based**: Each section is a separate, reusable React component
- **Clean Structure**: Organized file structure with proper separation of concerns
- **Modern Hooks**: Uses React hooks for state management and side effects
- **Professional Code**: Clean, maintainable, and well-documented code

### 🎨 **Beautiful Design**

- **Professional UI**: Clean, modern design with gradient accents
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **AOS Animations**: Smooth scroll-triggered animations throughout
- **Professional Typography**: Inter, Playfair Display, and Hind Siliguri fonts
- **Tailwind CSS**: Utility-first CSS framework for rapid development

### 🔧 **Technical Features**

- **Vite Build Tool**: Fast development and optimized production builds
- **ESLint**: Code quality and consistency
- **PostCSS**: Advanced CSS processing
- **Heroicons**: Beautiful SVG icons
- **AOS Library**: Animate On Scroll effects

## 📁 Project Structure

```
english-janala-portfolio/
├── public/
│   └── images/           # Image assets
├── src/
│   ├── components/       # React components
│   │   ├── Header.jsx    # Navigation header
│   │   ├── Hero.jsx      # Hero section with intro
│   │   ├── About.jsx     # About section
│   │   ├── Services.jsx  # Services offered
│   │   ├── Lessons.jsx   # Interactive lessons
│   │   ├── Portfolio.jsx # Portfolio showcase
│   │   ├── Testimonials.jsx # Student reviews
│   │   ├── Contact.jsx   # Contact form
│   │   └── Footer.jsx    # Footer section
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone or download the project**

   ```bash
   # If using git
   git clone <repository-url>
   cd english-janala-portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`

### Build for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

## 🎯 Component Features

### **Header Component**

- Sticky navigation with backdrop blur
- Mobile-responsive hamburger menu
- Smooth scroll navigation
- Professional gradient logo

### **Hero Component**

- Dynamic role rotation animation
- Professional introduction
- Achievement statistics
- Social media links
- Call-to-action buttons

### **About Component**

- Teaching philosophy in Bengali
- Skills and certifications
- Interactive feature cards
- Professional credentials

### **Services Component**

- Service packages with pricing
- Feature comparisons
- Popular service highlighting
- Free consultation CTA

### **Lessons Component**

- **Default tab functionality** (first lesson auto-loads)
- API integration with Programming Hero
- Interactive vocabulary cards
- Word pronunciation with Web Speech API
- Detailed word modal

### **Portfolio Component**

- Course showcase with ratings
- Student statistics
- Achievement metrics
- Professional project cards

### **Testimonials Component**

- Student success stories
- 5-star rating displays
- Achievement highlights
- Call-to-action section

### **Contact Component**

- Professional contact form
- Contact information cards
- Social media integration
- Form validation and success states

### **Footer Component**

- Organized navigation links
- Contact information
- Social media links
- Back-to-top functionality

## 🎨 Styling & Design

### **Color Scheme**

- Primary: Indigo to Purple gradients
- Accent: Blue tones
- Text: Gray scale
- Background: Subtle gradients

### **Typography**

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Bengali**: Hind Siliguri

### **Animations**

- **AOS**: Scroll-triggered animations
- **Hover Effects**: Smooth transitions
- **Loading States**: Professional spinners
- **Button Interactions**: Scale and color transitions

## 🌐 API Integration

The lessons component integrates with the Programming Hero API:

- **Lessons**: `https://openapi.programming-hero.com/api/levels/all`
- **Words**: `https://openapi.programming-hero.com/api/level/{id}`
- **Word Details**: `https://openapi.programming-hero.com/api/word/{id}`

## 📱 Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

### Other Platforms

The built files in the `dist` folder can be deployed to any static hosting service.

## 🔧 Customization

### **Colors**

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### **Fonts**

Update font imports in `index.html` and `tailwind.config.js`

### **Content**

Edit the component files in `src/components/` to update content

### **Images**

Replace images in the `public/images/` folder

## 📄 License

MIT License - feel free to use this project for your own portfolio.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies**
