# ClimaFix Summit Clone

A modern, responsive React.js clone of the ClimaFix Summit website featuring dark/light mode theming and mobile-first design.

## 🌟 Features

### ✨ Core Functionality
- **Responsive Design**: Mobile-first approach with optimized layouts for all device sizes
- **Dark/Light Mode**: Complete theming system with automatic system preference detection
- **Interactive Navigation**: Mobile hamburger menu with smooth animations
- **Social Sharing**: Functional sharing buttons for Facebook, Twitter, LinkedIn, WhatsApp, and Email
- **Gallery Sections**: Organized photo galleries for different years (2022, 2023, 2024)

### 🎨 Design Features
- **Modern UI**: Clean, professional design matching the original ClimaFix aesthetic
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Touch-Friendly**: Optimized button sizes and interactions for mobile devices

### 🛠️ Technical Features
- **React Context**: State management for theme switching
- **CSS Variables**: Dynamic theming with CSS custom properties
- **Grid Layout**: Responsive gallery layout using CSS Grid
- **Local Storage**: Persistent theme preference storage
- **Component Architecture**: Modular, reusable React components

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 769px - 1024px
- **Desktop**: 1025px - 1399px
- **Large Desktop**: 1400px+

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ayush0606/Climafix.git
   cd climafix-summit-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🎯 Project Structure

```
src/
├── components/
│   ├── Header.js & Header.css          # Navigation with theme toggle
│   ├── HeroSection.js & HeroSection.css # Main hero content
│   ├── Gallery.js & Gallery.css        # Gallery sections
│   ├── SocialShare.js & SocialShare.css # Social sharing buttons
│   ├── Footer.js & Footer.css          # Footer component
│   └── ThemeToggle.js & ThemeToggle.css # Theme switch button
├── contexts/
│   └── ThemeContext.js                 # Theme state management
├── App.js & App.css                    # Main app component
└── index.js & index.css                # App entry point
```

## 🌓 Theme System

The application supports both light and dark modes with:

- **Automatic Detection**: Respects user's system preference
- **Manual Toggle**: Theme switcher in the header
- **Persistent Storage**: Remembers user choice across sessions
- **Smooth Transitions**: Animated theme changes
- **Comprehensive Coverage**: All components adapt to theme changes

### Theme Variables

```css
/* Light Mode */
--primary-color: #2e7d32
--bg-primary: #ffffff
--text-primary: #333333

/* Dark Mode */
--primary-color: #4caf50
--bg-primary: #121212
--text-primary: #ffffff
```

## 📋 Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
