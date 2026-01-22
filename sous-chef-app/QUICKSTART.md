# Quick Start Guide 🚀

Get Sous Chef running in 5 minutes!

## For Developers

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up API Key

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your Anthropic API key
# Get one at: https://console.anthropic.com/
```

Your `.env` should look like:
```
VITE_ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## For Mobile Development

### iOS

```bash
# Build web assets
npm run build

# Add iOS platform (first time only)
npx cap add ios

# Sync and open Xcode
npm run sync && npm run ios
```

In Xcode:
1. Select a simulator or device
2. Click the Play ▶️ button

### Android

```bash
# Build web assets
npm run build

# Add Android platform (first time only)
npx cap add android

# Sync and open Android Studio
npm run sync && npm run android
```

In Android Studio:
1. Wait for Gradle sync
2. Click Run ▶️

## Testing the App

### Recipe Finder Mode

1. Enter ingredients: `chicken, tomatoes, garlic, pasta`
2. Choose strictness level
3. Click "Search"
4. Browse recipes and view details

### Test Kitchen Mode

1. Switch to "Test Kitchen" tab
2. Enter dish name: `Spicy Pasta`
3. Add ingredients as chips
4. Click "Start Test Kitchen"
5. Try commands:
   - `taste: needs more spice`
   - `adjust: added red pepper flakes`
   - `status`
   - `export summary`

## Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Mobile
npm run sync             # Sync web → native
npm run ios              # Open in Xcode
npm run android          # Open in Android Studio

# Capacitor
npx cap add ios          # Add iOS platform
npx cap add android      # Add Android platform
npx cap copy             # Copy web assets to native
npx cap update           # Update Capacitor and plugins
```

## Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### iOS build fails
```bash
cd ios/App && pod install && cd ../..
npm run sync
```

### Hot reload not working
- Make sure dev server is running (`npm run dev`)
- Clear browser cache
- Restart the dev server

### API errors
- Check your API key in `.env`
- Verify you have credits in your Anthropic account
- Check browser console for error details

## Next Steps

1. ✅ Get the app running locally
2. ✅ Test both modes (Recipe Finder + Test Kitchen)
3. ✅ Build for mobile (if needed)
4. 📖 Read the full README.md for deployment
5. 🎨 Customize the design
6. 🚀 Deploy to App Stores!

## Need Help?

- Check the main [README.md](./README.md)
- Open an issue on GitHub
- Review Capacitor docs: [capacitorjs.com](https://capacitorjs.com/)

Happy cooking! 👨‍🍳
