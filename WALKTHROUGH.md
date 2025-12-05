# VCard Merchant Onboarding - Walkthrough Guide

## 📋 Overview

This is a mobile-first, multi-step merchant onboarding prototype built with React + Vite. The application supports **English**, **Spanish**, and **Portuguese** localization and features a clean, modern UI with VCard branding.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18.19.1 or higher
- npm (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd /home/mlexp/source/repo/ExtPilot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to: `http://localhost:5173`
   - The app should automatically reload when you make changes

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

---

## 🎯 Features

### ✅ Multi-Step Form Flow
1. **Step 1: Business Information** - Collect basic business details
2. **Step 2: Verification** - Document upload and tax ID verification
3. **Step 3: Payment Setup** - Bank account configuration
4. **Success Page** - Confirmation screen

### ✅ Form Validation
- All required fields are validated before proceeding
- Inline error messages for better UX
- Real-time validation feedback

### ✅ Localization (i18n)
- **English (EN)** - Default language
- **Spanish (ES)** - For LATAM markets
- **Portuguese (PT)** - For Portuguese-speaking regions

### ✅ State Management
- Uses React Context API for global form state
- Data persists across navigation steps

### ✅ Mobile-First Design
- Responsive layouts optimized for mobile devices
- Touch-friendly interface elements
- Works seamlessly on desktop as well

### ✅ VCard Branding
- Custom color scheme using Tailwind CSS
- `vcard-blue`: #1A1F71
- `vcard-gold`: #F7B600
- `vcard-dark`: #15195A

---

## 📂 Project Structure

```
ExtPilot/
├── src/
│   ├── components/
│   │   └── ui/               # Reusable UI components
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       ├── Card.jsx
│   │       ├── ProgressBar.jsx
│   │       └── LanguageSelector.jsx
│   ├── context/
│   │   └── OnboardingContext.jsx  # Global state management
│   ├── i18n/
│   │   ├── config.js             # i18next configuration
│   │   └── locales/              # Translation files
│   │       ├── en.json
│   │       ├── es.json
│   │       └── pt.json
│   ├── layouts/
│   │   └── MainLayout.jsx        # App layout with header
│   ├── pages/                    # Page components
│   │   ├── Step1Business.jsx
│   │   ├── Step2Verification.jsx
│   │   ├── Step3Payment.jsx
│   │   └── Success.jsx
│   ├── App.jsx                   # Main app with routing
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── tailwind.config.js            # Tailwind configuration
├── package.json
└── vite.config.js
```

---

## 🎬 Application Demo

### Video Recordings

#### Complete Onboarding Flow
**Watch the full user journey through all steps:**

![Complete Onboarding Flow](artifacts/recordings/complete_onboarding_flow.webp)

> **File:** `artifacts/recordings/complete_onboarding_flow.webp` (1.3 MB)  
> **Duration:** ~30 seconds  
> **Shows:** Business Info → Verification → Payment → Success

This recording demonstrates:
- Filling out all three form steps
- Navigation between steps
- Progress bar updates
- Form submission and success confirmation

---

#### Form Validation Demo
**See validation in action:**

![Form Validation Demo](artifacts/recordings/form_validation_demo.webp)

> **File:** `artifacts/recordings/form_validation_demo.webp` (1.9 MB)  
> **Duration:** ~45 seconds  
> **Shows:** Validation errors, field interactions, language switching

This recording demonstrates:
- Clicking "Next" without filling fields (shows validation errors)
- Error messages appearing in real-time
- Form corrections and successful navigation
- Multi-language support (EN → ES → PT)

---

### Screenshots

The application has been fully tested and documented. All screenshots and video recordings are available in the `artifacts/` directory:

**Screenshots:**
- `artifacts/screenshots/vcard_header.png` - Application header with VCARD branding
- `artifacts/screenshots/spanish_localization.png` - Spanish language demo

---

### Step-by-Step Flow

#### 1. **Step 1: Business Information**
![Step 1 - Business Info](artifacts/screenshots/vcard_header.png)

**Form Fields:**
- Business Name (required)
- Business Type (required)
- Address (required)

**Actions:**
- Fill in all fields
- Click "Next: Verification"

---

#### 2. **Step 2: Verification**
![Spanish Localization](artifacts/screenshots/spanish_localization.png)

**Form Fields:**
- Tax ID (required)
- Document Upload (mock interface)

**Actions:**
- Enter Tax ID
- Click upload area (mock upload)
- Click "Next: Payment"

---

#### 3. **Step 3: Payment Setup**

**Form Fields:**
- Account Holder Name (required)
- Account Number (required)
- Bank Name (required)

**Actions:**
- Fill in bank details
- Click "Complete Setup"

---

#### 4. **Success Page**

**Confirmation Message:**
- "You're all set!"
- Review notification message
- Click "Go to Dashboard"

---

## 🌐 Testing Localization

### Switch Languages

Use the language selector in the header:
- **EN** → English
- **ES** → Spanish (Español)
- **PT** → Portuguese (Português)

### Test in Different Languages

1. Start the app: `npm run dev`
2. Open `http://localhost:5173`
3. Click **ES** in the header
4. Go through the flow - all text should be in Spanish
5. Click **PT** - all text should change to Portuguese

---

## 🧪 Manual Testing Guide

### Test Validation

1. Navigate to Step 1
2. Click "Next: Verification" **without filling fields**
3. **Expected:** Red error messages appear below each field
4. Fill in the fields
5. **Expected:** Errors disappear, navigation proceeds

### Test State Persistence

1. Fill Step 1 and proceed to Step 2
2. Click "Back"
3. **Expected:** Your data from Step 1 is still there
4. Proceed forward again
5. **Expected:** All previously entered data persists

### Test Multi-Language

1. Start on Step 1 in English
2. Switch to Spanish (ES)
3. **Expected:** All labels and buttons update to Spanish
4. Fill the form and proceed
5. **Expected:** Language remains Spanish throughout

---

## 🛠️ Development Commands

### Start Development Server
```bash
npm run dev
```
- Runs on `http://localhost:5173`
- Hot module replacement enabled
- Auto-refresh on file changes

### Build for Production
```bash
npm run build
```
- Creates optimized bundle in `dist/`
- Minifies JavaScript and CSS
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
- Serves the production build locally
- Test before deployment

### Lint Code
```bash
npm run lint
```
- Check for code quality issues
- ESLint configuration included

---

## 🎨 Customization

### Update Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  vcard: {
    blue: '#1A1F71',    // Primary brand color
    gold: '#F7B600',    // Accent color
    dark: '#15195A',    // Hover/active states
  }
}
```

### Add New Languages

1. Create translation file: `src/i18n/locales/[lang].json`
2. Add resource in `src/i18n/config.js`:
   ```javascript
   resources: {
     en: { translation: enTranslations },
     es: { translation: esTranslations },
     pt: { translation: ptTranslations },
     // Add new language here
   }
   ```
3. Update `LanguageSelector.jsx` to include new language button

### Modify Form Fields

Edit the respective step component:
- `src/pages/Step1Business.jsx` - Business information
- `src/pages/Step2Verification.jsx` - Verification
- `src/pages/Step3Payment.jsx` - Payment setup

Update the `OnboardingContext.jsx` to include new fields in the initial state.

---

## 📦 Dependencies

### Core
- **React** 18.2.0 - UI library
- **React Router DOM** 6.22.1 - Routing
- **Vite** 5.4.21 - Build tool

### Styling
- **Tailwind CSS** 3.4.1 - Utility-first CSS
- **clsx** 2.1.1 - Conditional classes
- **tailwind-merge** 2.2.1 - Merge Tailwind classes

### Localization
- **i18next** 23.10.0 - Internationalization framework
- **react-i18next** 14.0.5 - React bindings for i18next

### UI/UX
- **lucide-react** 0.344.0 - Icon library
- **framer-motion** 11.0.0 - Animation library (optional)

---

## 🚀 Future Enhancements

### Backend Integration
- Connect to REST API or GraphQL endpoint
- Add authentication (OAuth, JWT)
- Implement actual file upload to cloud storage

### Enhanced Validation
- Add email validation
- Phone number formatting
- Business registration number verification

### Additional Features
- Multi-file upload support
- Progress save/resume functionality
- Email confirmation step
- Terms & conditions acceptance

### Testing
- Add Jest unit tests
- Add Playwright E2E tests
- Add Storybook for component documentation

---

## 📝 Notes

- This is a **prototype** - no backend integration yet
- File upload is **mocked** - no actual file processing
- Form data is stored in **React Context** (client-side only)
- No data persistence after page reload

---

## 🤝 Support

For questions or issues:
1. Check the code comments in source files
2. Review the translation files for localization strings
3. Inspect browser console for runtime errors
4. Use React DevTools for debugging state

---

## 📄 License

This is a prototype project for demonstration purposes.

---

**Last Updated:** December 5, 2024  
**Version:** 1.0.0
