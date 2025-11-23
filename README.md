# Solara Systems - Solar Panel Installer Landing Page

A modern, responsive single-page landing page for a solar panel installation company. This project showcases solar energy solutions with interactive tools, financing options, and customer testimonials.

## 📋 Project Overview

Solara Systems is a professional landing page designed for solar panel installation companies. The website features a clean, modern design with a sunny yellow and blue color scheme that reflects the solar energy theme. It includes interactive calculators, qualification tools, and comprehensive information about solar solutions for both residential and commercial customers.

The page is fully responsive and optimized for all devices, providing an excellent user experience across desktops, tablets, and mobile phones.

## ✨ Features

- **Hero Section**: Eye-catching introduction with call-to-action button
- **Savings Calculator**: Interactive tool to calculate potential solar savings based on zip code and monthly electric bill
- **Roof Qualification Tool**: Assessment form to determine if a roof qualifies for solar installation
- **Process Overview**: Step-by-step guide through the solar installation process
- **Financing Options**: Detailed information about purchase, loan, and lease options
- **Customer Testimonials**: Social proof with real customer experiences and savings highlights
- **FAQ Section**: Accordion-style frequently asked questions
- **Responsive Design**: Mobile-first approach with Bootstrap grid system
- **Smooth Scrolling**: Enhanced navigation with smooth scroll animations
- **Interactive Animations**: Fade-in effects and hover animations for better user engagement
- **Modern UI/UX**: Clean design with gradient backgrounds and card-based layouts

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Custom styling with CSS variables, gradients, and animations
- **JavaScript (ES6+)**: Interactive functionality and form handling
- **Bootstrap 5.3.0**: Responsive grid system and components
- **Font Awesome 6.0.0**: Icon library for visual elements

## 📁 Project Structure

```
Solara Systems/
│
├── index.html          # Main HTML file with all page content
├── styles.css          # Custom CSS styles and animations
├── script.js           # JavaScript for interactivity and calculations
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete page structure including header, hero section, calculator, qualification tool, process steps, financing options, testimonials, FAQ, and footer.

- **styles.css**: Custom stylesheet with:
  - CSS variables for color scheme
  - Responsive design breakpoints
  - Animation keyframes
  - Custom component styling
  - Footer and copyright link highlighting

- **script.js**: JavaScript functionality including:
  - Savings calculator logic
  - Roof qualification assessment
  - Smooth scrolling navigation
  - Form validation
  - Intersection Observer for animations
  - Interactive hover effects

## 🚀 Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)
- A code editor (VS Code, Sublime Text, etc.) - optional

### Installation Steps

1. **Clone or Download** the project files to your local machine

2. **Open the Project**
   - Simply open `index.html` in your web browser, or
   - Use a local development server for better performance

3. **Using a Local Server (Recommended)**
   
   **Option A: Using Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   Then navigate to `http://localhost:8000` in your browser.

   **Option B: Using Node.js (http-server)**
   ```bash
   npm install -g http-server
   http-server
   ```
   Then navigate to the URL shown in the terminal.

   **Option C: Using VS Code Live Server**
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

4. **No Build Process Required**
   - This is a static website with no build step needed
   - All dependencies (Bootstrap, Font Awesome) are loaded via CDN
   - Simply open the HTML file or serve it through a web server

### Customization

To customize the website:

1. **Colors**: Modify CSS variables in `styles.css`:
   ```css
   :root {
       --sunny-yellow: #FFEB3B;
       --dark-blue: #0D47A1;
       --sky-blue: #29B6F6;
       --green: #4CAF50;
   }
   ```

2. **Content**: Edit text directly in `index.html`

3. **Functionality**: Modify calculations and logic in `script.js`

## 🎯 Intended Use

This landing page is designed for:

- **Solar Panel Installation Companies**: Use as a professional website to showcase services and generate leads
- **Web Developers**: Reference implementation for creating similar single-page applications
- **Students & Learners**: Educational resource for learning modern web development techniques
- **Portfolio Projects**: Showcase responsive design and interactive web development skills
- **Demo & Testing**: Prototype for solar energy business websites

### Use Cases

- Lead generation for solar installation businesses
- Customer education about solar energy benefits
- Interactive tools for potential customers to assess their solar potential
- Showcasing financing options and process transparency
- Building trust through testimonials and professional design

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://RiverTheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

**Developed by [RiverTheme](https://rivertheme.com/)**

