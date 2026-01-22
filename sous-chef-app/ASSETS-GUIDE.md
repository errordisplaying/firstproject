# App Assets Guide 🎨

How to create and add all required assets for App Store submission.

## App Icon

### Design Requirements

**Style Guidelines:**
- Simple, recognizable design
- Avoid text (it becomes unreadable at small sizes)
- Use the chef hat as the main element
- Background: #8B5A3C or #FFF8F0
- High contrast for visibility

**Technical Requirements:**
- **iOS**: 1024x1024px PNG (no alpha channel)
- **Android**: 512x512px PNG (can have transparency)
- **File format**: PNG
- **Color space**: sRGB or P3

### Design Tools

**Free Options:**
1. **Figma** (recommended)
   - Use the template: 1024x1024 frame
   - Export as PNG @1x, @2x, @3x
   - [figma.com](https://figma.com)

2. **Canva**
   - Custom size: 1024x1024
   - Export as PNG
   - [canva.com](https://canva.com)

3. **GIMP** (Desktop)
   - Free Photoshop alternative
   - [gimp.org](https://gimp.org)

**Paid Options:**
- Adobe Illustrator (vector, scalable)
- Sketch (Mac only)
- Affinity Designer (one-time purchase)

### Icon Generation Services

These services generate all required sizes automatically:

1. **AppIcon.co** (Free)
   - Upload 1024x1024 PNG
   - Downloads iOS and Android icon sets
   - [appicon.co](https://appicon.co)

2. **Icon Kitchen** (Free)
   - Upload source image
   - Generates all sizes
   - [icon.kitchen](https://icon.kitchen)

3. **MakeAppIcon** (Free)
   - Upload 1024x1024
   - Get organized folders
   - [makeappicon.com](https://makeappicon.com)

### iOS Icon Sizes Required

In `ios/App/App/Assets.xcassets/AppIcon.appiconset/`:

| Size | Usage | Filename |
|------|-------|----------|
| 20x20 @2x | Settings | 40x40 |
| 20x20 @3x | Settings | 60x60 |
| 29x29 @2x | Settings | 58x58 |
| 29x29 @3x | Settings | 87x87 |
| 40x40 @2x | Spotlight | 80x80 |
| 40x40 @3x | Spotlight | 120x120 |
| 60x60 @2x | App Icon | 120x120 |
| 60x60 @3x | App Icon | 180x180 |
| 76x76 @1x | iPad | 76x76 |
| 76x76 @2x | iPad Pro | 152x152 |
| 83.5x83.5 @2x | iPad Pro | 167x167 |
| 1024x1024 | App Store | 1024x1024 |

### Android Icon Sizes Required

In `android/app/src/main/res/`:

| Density | Size | Folder |
|---------|------|--------|
| MDPI | 48x48 | mipmap-mdpi |
| HDPI | 72x72 | mipmap-hdpi |
| XHDPI | 96x96 | mipmap-xhdpi |
| XXHDPI | 144x144 | mipmap-xxhdpi |
| XXXHDPI | 192x192 | mipmap-xxxhdpi |

### Quick Icon Setup

**Option 1: Use Icon Generator**
```bash
# 1. Upload 1024x1024 icon to appicon.co
# 2. Download the generated files
# 3. Extract and copy to project:

# iOS
cp -R AppIcon.appiconset/* ios/App/App/Assets.xcassets/AppIcon.appiconset/

# Android
cp -R android/* android/app/src/main/res/
```

**Option 2: Capacitor Asset Generator** (Recommended)
```bash
# Install the generator
npm install -D @capacitor/assets

# Create source icon
# Create a 1024x1024 icon.png in project root

# Generate all sizes
npx capacitor-assets generate --iconBackgroundColor '#8B5A3C'
```

## Screenshots

### iOS Requirements

**6.5" Display (iPhone 14 Pro Max, 15 Pro Max):**
- Size: 1290 x 2796 pixels
- Format: PNG or JPG
- Quantity: 6-10 recommended

**5.5" Display (iPhone 8 Plus):**
- Size: 1242 x 2208 pixels
- Format: PNG or JPG
- Quantity: 6-10 recommended

### Android Requirements

**Minimum:**
- Size: Various aspect ratios supported
- Format: PNG or JPG (24-bit)
- Minimum 2 screenshots required
- Recommended: 6-8 screenshots

### Screenshot Ideas

1. **Welcome/Feature Overview**
   - Show the app's main value proposition
   - "Find recipes from your ingredients"

2. **Recipe Input**
   - Ingredient entry screen
   - Show the natural language parsing

3. **Recipe Results**
   - Beautiful recipe cards with images
   - Show 2-3 recipe options

4. **Recipe Details**
   - Expanded recipe view
   - Show steps, nutrition, timing

5. **Test Kitchen Setup**
   - Creating a new Test Kitchen session
   - Adding ingredients as chips

6. **Test Kitchen Active**
   - Show suggestions and iterations
   - Demonstrate the AI feedback

### Taking Screenshots

**iOS Simulator:**
```bash
# Run the app
npm run ios

# In Xcode:
# 1. Choose "iPhone 14 Pro Max" simulator
# 2. Run app (⌘R)
# 3. Navigate to the screen
# 4. Take screenshot (⌘S) or use macOS Screenshot tool
# 5. Repeat for iPhone 8 Plus simulator
```

**Android Emulator:**
```bash
# Run the app
npm run android

# In Android Studio:
# 1. Create emulator with appropriate screen size
# 2. Run app
# 3. Take screenshot (camera icon in emulator controls)
```

### Screenshot Enhancement

**Tools:**
1. **Previewed** (Mac, paid)
   - Add device frames
   - Add text overlays
   - Professional mockups
   - [previewed.app](https://previewed.app)

2. **Screenshot.rocks** (Free)
   - Add device frames online
   - Simple interface
   - [screenshot.rocks](https://screenshot.rocks)

3. **Figma** (Free)
   - Create custom frames
   - Add text and branding
   - Export in exact sizes

**Best Practices:**
- Use actual app content (not mockups)
- Show variety of features
- Keep text minimal and legible
- Maintain consistent style
- Use high-quality images
- Test on multiple devices

## App Preview Video (Optional)

### iOS App Preview

**Requirements:**
- Length: 15-30 seconds
- Format: .mov, .m4v, or .mp4
- Resolution: Matches screenshot sizes
- Orientation: Portrait (recommended)

**Content Ideas:**
1. Open app → Enter ingredients
2. Browse recipe results
3. Expand recipe details
4. Switch to Test Kitchen
5. Get AI suggestions

**Tools:**
- **QuickTime** (Mac): Screen recording
- **OBS Studio** (Free): Advanced recording
- **ScreenFlow** (Mac, paid): Professional editing

### Google Play Feature Graphic

**Requirements:**
- Size: 1024 x 500 pixels
- Format: PNG or JPG (24-bit)
- Required: Yes (for Google Play)

**Content:**
- App name: "Sous Chef"
- Tagline: "AI Kitchen Assistant"
- Key visual (chef hat icon)
- Background color: #8B5A3C or #FFF8F0

**Tools:**
- Canva (use template: 1024x500)
- Figma (create frame)
- Photoshop/GIMP

## Splash Screen

The splash screen is configured in `capacitor.config.json`:

```json
{
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 2000,
      "backgroundColor": "#FFF8F0",
      "showSpinner": false
    }
  }
}
```

**Custom Splash Screen (Optional):**

1. Create splash image:
   - Size: 2732 x 2732 pixels (iOS)
   - Size: 1920 x 1920 pixels (Android)
   - Format: PNG with transparency
   - Content: Chef hat logo centered

2. Add to project:
   ```bash
   # iOS
   ios/App/App/Assets.xcassets/Splash.imageset/

   # Android
   android/app/src/main/res/drawable/splash.png
   ```

## Asset Checklist

Before submission:

### iOS
- [ ] App icon: 1024x1024 + all sizes
- [ ] 6.5" screenshots (6-10)
- [ ] 5.5" screenshots (6-10)
- [ ] App preview video (optional)
- [ ] Splash screen (optional)

### Android
- [ ] App icon: 512x512 + all densities
- [ ] Screenshots (6-8 recommended)
- [ ] Feature graphic: 1024x500
- [ ] Promo video (optional)
- [ ] Splash screen (optional)

## Quick Start Commands

```bash
# Generate all icon sizes (recommended)
npm install -D @capacitor/assets
npx capacitor-assets generate

# Take screenshots
npm run ios     # iOS simulator
npm run android # Android emulator

# Build for testing
npm run build
npm run sync
```

## Resources

- [iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [Android Icon Design Guidelines](https://developer.android.com/google-play/resources/icon-design-specifications)
- [App Store Screenshot Specifications](https://help.apple.com/app-store-connect/#/devd274dd925)
- [Google Play Asset Guidelines](https://support.google.com/googleplay/android-developer/answer/9866151)

---

**Pro Tip**: Create your assets early in development. It's easier to iterate on design before submission deadline! 🎨
