# Sous Chef - AI-Powered Kitchen Companion 👨‍🍳

An intelligent recipe finder and test kitchen assistant powered by Claude AI. Find recipes based on your available ingredients, or use the Test Kitchen mode to iterate and perfect your dishes.

## Features

- **Recipe Finder**: Get recipe suggestions based on ingredients you have
- **Test Kitchen**: Iterate and improve dishes with AI guidance
- **Smart Ingredient Parser**: Natural language ingredient input
- **Beautiful UI**: Handcrafted design with warm, inviting colors
- **Cross-Platform**: Works on iOS, Android, and web
- **Offline Storage**: Test Kitchen sessions persist locally

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Anthropic API Key** (get one at [console.anthropic.com](https://console.anthropic.com/))

For iOS development:
- **macOS** with Xcode installed
- **CocoaPods** (`sudo gem install cocoapods`)

For Android development:
- **Android Studio**
- **Java Development Kit (JDK) 11+**

## Quick Start

### 1. Clone and Install

```bash
cd sous-chef-app
npm install
```

### 2. Configure API Key

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:

```
VITE_ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
```

**Note**: Users can also enter their API key directly in the app on first launch.

### 3. Run in Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

### Web Build

```bash
npm run build
```

The production build will be in the `dist/` directory. You can preview it:

```bash
npm run preview
```

### iOS Build

1. **Build the web assets:**
   ```bash
   npm run build
   ```

2. **Add iOS platform (first time only):**
   ```bash
   npx cap add ios
   ```

3. **Sync the project:**
   ```bash
   npm run sync
   ```

4. **Open in Xcode:**
   ```bash
   npm run ios
   ```

5. **In Xcode:**
   - Select your development team in Signing & Capabilities
   - Choose a target device or simulator
   - Click the Play button to run

### Android Build

1. **Build the web assets:**
   ```bash
   npm run build
   ```

2. **Add Android platform (first time only):**
   ```bash
   npx cap add android
   ```

3. **Sync the project:**
   ```bash
   npm run sync
   ```

4. **Open in Android Studio:**
   ```bash
   npm run android
   ```

5. **In Android Studio:**
   - Wait for Gradle sync to complete
   - Click Run

## App Store Deployment Guide

### iOS App Store

#### Prerequisites
- Apple Developer Account ($99/year)
- macOS with Xcode installed
- App Store Connect access

#### Steps

1. **Prepare App Icon and Assets**
   - Create app icon in all required sizes (see Assets section below)
   - Add icons to `ios/App/App/Assets.xcassets/AppIcon.appiconset/`

2. **Configure in Xcode**
   ```bash
   npm run ios
   ```
   - Update Bundle Identifier (e.g., `com.yourcompany.souschef`)
   - Set Version and Build numbers
   - Configure Signing & Capabilities with your team

3. **Update App Information**
   - Edit `Info.plist` with proper descriptions:
     - Privacy - Camera Usage Description (if using camera)
     - Privacy - Photo Library Usage Description

4. **Build for Archive**
   - In Xcode: Product → Archive
   - Once archived, click "Distribute App"
   - Choose "App Store Connect"
   - Follow the upload wizard

5. **App Store Connect**
   - Go to [appstoreconnect.apple.com](https://appstoreconnect.apple.com)
   - Create a new app
   - Fill in metadata:
     - App name: "Sous Chef"
     - Subtitle: "AI-Powered Kitchen Assistant"
     - Description: (see Marketing section below)
     - Keywords: cooking, recipes, AI, kitchen, assistant
     - Screenshots: 6.5" and 5.5" displays (required)
   - Submit for review

#### App Store Screenshots
You need screenshots for:
- 6.5" display (iPhone 14 Pro Max, 15 Pro Max)
- 5.5" display (iPhone 8 Plus)

Take screenshots of:
1. Recipe finder with results
2. Test Kitchen active session
3. Recipe details view
4. Ingredient input screen

### Android Play Store

#### Prerequisites
- Google Play Developer Account ($25 one-time)
- Android Studio

#### Steps

1. **Generate Signing Key**
   ```bash
   keytool -genkey -v -keystore sous-chef-release.keystore -alias sous-chef -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Configure Gradle Signing**
   Edit `android/app/build.gradle`:
   ```gradle
   android {
       ...
       signingConfigs {
           release {
               storeFile file("../../sous-chef-release.keystore")
               storePassword "your-password"
               keyAlias "sous-chef"
               keyPassword "your-password"
           }
       }
       buildTypes {
           release {
               signingConfig signingConfigs.release
               minifyEnabled false
               proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
           }
       }
   }
   ```

3. **Build Release APK/AAB**
   ```bash
   cd android
   ./gradlew bundleRelease
   ```

   The AAB will be at: `android/app/build/outputs/bundle/release/app-release.aab`

4. **Upload to Play Console**
   - Go to [play.google.com/console](https://play.google.com/console)
   - Create a new app
   - Fill in store listing
   - Upload AAB
   - Complete content rating questionnaire
   - Submit for review

## App Assets

### App Icon

You need to create app icons in multiple sizes. Here's a checklist:

**iOS (in `ios/App/App/Assets.xcassets/AppIcon.appiconset/`):**
- 20x20 @2x, @3x
- 29x29 @2x, @3x
- 40x40 @2x, @3x
- 60x60 @2x, @3x
- 76x76, 76x76 @2x
- 83.5x83.5 @2x
- 1024x1024 (App Store)

**Android (in `android/app/src/main/res/`):**
- mipmap-mdpi: 48x48
- mipmap-hdpi: 72x72
- mipmap-xhdpi: 96x96
- mipmap-xxhdpi: 144x144
- mipmap-xxxhdpi: 192x192

**Design Recommendations:**
- Use the chef hat icon as the base
- Background color: #8B5A3C (warm brown)
- Simple, recognizable design
- No text in icon (put it in the app name)

### Splash Screen

Configure in `capacitor.config.json` (already set up):
- Background: #FFF8F0 (warm cream)
- Consider adding the chef hat logo in center

## Marketing Copy

### App Name
**Sous Chef**

### Subtitle
**AI-Powered Kitchen Assistant**

### Short Description (80 chars)
Find recipes from your ingredients or perfect dishes with AI-guided iteration.

### Full Description

Turn your kitchen into a creative space with Sous Chef, your personal AI cooking assistant powered by Claude.

**FIND RECIPES FROM WHAT YOU HAVE**
Simply list your ingredients—no need for exact formatting. Sous Chef understands natural language and finds recipes that match what's in your kitchen.

**TEST KITCHEN MODE**
Perfecting a dish? Use Test Kitchen to iterate and improve. Get real-time suggestions, log tasting notes, and track your culinary experiments.

**SMART & FLEXIBLE**
- Choose strict mode to use only listed ingredients
- Or go flexible and include common pantry staples
- Filter by cuisine type and cooking time
- Get detailed nutrition information

**BEAUTIFUL DESIGN**
Handcrafted with a warm, inviting interface that makes cooking a joy.

**FEATURES**
• Natural ingredient parsing
• 2-3 recipe suggestions per search
• Detailed step-by-step instructions
• Nutrition facts for every recipe
• Test Kitchen session persistence
• Image previews for recipes
• Export cooking notes

Whether you're a beginner cook or a seasoned chef, Sous Chef helps you make the most of your ingredients and perfect your favorite dishes.

**Privacy First**
Your API key and cooking sessions are stored securely on your device.

### Keywords
cooking, recipes, AI, kitchen, assistant, ingredients, food, chef, meal planning, nutrition, test kitchen, cooking tips, recipe finder, meal prep, culinary

## Project Structure

```
sous-chef-app/
├── src/
│   ├── App.jsx           # Main app component
│   ├── SousChef.jsx      # Core application logic
│   ├── storage.js        # Cross-platform storage utility
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── ios/                  # iOS native project (generated)
├── android/              # Android native project (generated)
├── dist/                 # Production build output
├── capacitor.config.json # Capacitor configuration
├── vite.config.js        # Vite build configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Dependencies and scripts
```

## Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Mobile Framework**: Capacitor
- **AI**: Claude API (Anthropic)
- **Storage**: Capacitor Preferences / localStorage

## Development Tips

### Hot Reload on Mobile

For live reload during development:

```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Run on iOS
npm run ios

# In Xcode, change the capacitor.config.json server.url to your local IP
# Then rebuild
```

### Debugging

- **Web**: Use browser DevTools
- **iOS**: Use Safari Web Inspector (Develop → Simulator → localhost)
- **Android**: Use Chrome DevTools (chrome://inspect)

### Common Issues

**Build fails with "Module not found":**
```bash
rm -rf node_modules package-lock.json
npm install
```

**iOS build fails:**
```bash
cd ios/App
pod install
cd ../..
npm run sync
```

**Android Gradle errors:**
```bash
cd android
./gradlew clean
cd ..
npm run sync
```

## API Key Security

**IMPORTANT**: Never commit your `.env` file or expose your API key in the code.

The app handles API keys in two ways:
1. **Environment Variable** (for development): Set `VITE_ANTHROPIC_API_KEY` in `.env`
2. **User Input** (for production): Users enter their own API key in the app

For App Store distribution, you may want to:
- Implement a backend proxy to hide the API key
- Or provide a subscription model where users get API access
- Or continue letting users bring their own API key

## Cost Estimates

Using Claude API (as of Jan 2025):
- **Claude Sonnet 4**: ~$3 per million input tokens, ~$15 per million output tokens
- **Average recipe query**: ~500 input tokens + ~800 output tokens ≈ $0.013
- **100 recipe queries**: ~$1.30

## License

MIT License - feel free to use and modify!

## Support

For issues and feature requests, please open an issue on GitHub.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ and Claude AI**

Happy Cooking! 👨‍🍳🍳
