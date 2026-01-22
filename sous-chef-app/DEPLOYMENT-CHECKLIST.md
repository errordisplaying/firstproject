# Deployment Checklist ✅

Use this checklist to ensure you're ready for App Store submission.

## Pre-Launch Checklist

### Development

- [ ] All features tested and working
- [ ] No console errors in production build
- [ ] API key management tested
- [ ] Recipe finder returns valid results
- [ ] Test Kitchen mode works correctly
- [ ] Image loading works
- [ ] Storage persistence works
- [ ] Error handling displays helpful messages

### Assets

- [ ] App icon created for all sizes
  - [ ] iOS: 1024x1024 + all required sizes
  - [ ] Android: 512x512 + all densities
- [ ] Splash screen configured
- [ ] Screenshots taken (6 per platform minimum)
  - [ ] 6.5" iPhone display
  - [ ] 5.5" iPhone display
  - [ ] Android tablet (if applicable)
- [ ] App Store preview video (optional but recommended)

### Configuration

- [ ] Bundle identifier set correctly
  - iOS: In Xcode project settings
  - Android: In `android/app/build.gradle`
- [ ] Version number set (e.g., 1.0.0)
- [ ] Build number set (starts at 1)
- [ ] App name finalized
- [ ] Privacy policy URL ready (required for App Store)
- [ ] Support URL ready
- [ ] Marketing website (optional)

### iOS Specific

- [ ] Apple Developer account active ($99/year)
- [ ] App created in App Store Connect
- [ ] Team and signing configured in Xcode
- [ ] All required app icons added
- [ ] Info.plist updated with proper descriptions:
  - [ ] Camera usage (if using camera)
  - [ ] Photo library usage (if using photos)
- [ ] Archive builds successfully in Xcode
- [ ] Test on physical device (not just simulator)
- [ ] TestFlight build uploaded and tested

### Android Specific

- [ ] Google Play Developer account active ($25 one-time)
- [ ] App created in Play Console
- [ ] Release signing key generated and secured
- [ ] Signing configured in Gradle
- [ ] Release AAB builds successfully
- [ ] Content rating questionnaire completed
- [ ] Data safety section completed
- [ ] Test on physical device

### Legal & Compliance

- [ ] Privacy policy created and hosted
  - Must explain what data you collect
  - Must explain API key storage
  - Must explain Claude API usage
- [ ] Terms of service (optional but recommended)
- [ ] Age rating determined
- [ ] Export compliance (usually "No" for this app)
- [ ] Content rights verified (all images, text, etc.)

### App Store Listing

- [ ] App name (max 30 chars): "Sous Chef"
- [ ] Subtitle (max 30 chars iOS): "AI Kitchen Assistant"
- [ ] Short description written (Android, max 80 chars)
- [ ] Full description written (max 4000 chars)
- [ ] Keywords researched and added
- [ ] Primary category selected: Food & Drink
- [ ] Secondary category (optional)
- [ ] Support email configured
- [ ] Promotional text (iOS, max 170 chars)

### Screenshots Required

**iOS (6.5" display - iPhone 14 Pro Max):**
1. Recipe finder with ingredient input
2. Recipe search results with images
3. Recipe detail view expanded
4. Test Kitchen session setup
5. Test Kitchen active with suggestions
6. Test Kitchen status/export view

**iOS (5.5" display - iPhone 8 Plus):**
- Same 6 screenshots, resized

**Android:**
- Minimum 2, recommended 6-8 screenshots
- Multiple aspect ratios supported

### Testing

- [ ] All user flows tested
- [ ] Tested with no API key (shows input screen)
- [ ] Tested with invalid API key (shows error)
- [ ] Tested with valid API key (works correctly)
- [ ] Tested offline behavior
- [ ] Tested on slow network
- [ ] Tested ingredient parsing edge cases
- [ ] Tested Test Kitchen session persistence
- [ ] Memory usage acceptable
- [ ] Battery usage acceptable
- [ ] No crashes or freezes

### Performance

- [ ] App launches in < 3 seconds
- [ ] Recipe search completes in < 10 seconds
- [ ] Images load progressively
- [ ] Smooth scrolling
- [ ] No memory leaks
- [ ] Build size < 50MB (ideally < 20MB)

## Submission Day Checklist

### Final Build

- [ ] Version number incremented
- [ ] Build number incremented
- [ ] Release notes written
- [ ] Clean build with no warnings
- [ ] Production API endpoint configured (if applicable)
- [ ] Debug logging disabled
- [ ] Source maps disabled or uploaded separately

### iOS Submission

1. [ ] Archive in Xcode
2. [ ] Validate archive (Xcode will check for issues)
3. [ ] Upload to App Store Connect
4. [ ] Wait for processing (can take 10-30 minutes)
5. [ ] Select build in App Store Connect
6. [ ] Fill in "What's New in This Version"
7. [ ] Add screenshots if not already added
8. [ ] Set pricing (Free recommended initially)
9. [ ] Set availability (All countries or specific)
10. [ ] Submit for review

**Expected Timeline:**
- Review time: 1-3 days typically
- First app: Might take 3-7 days
- Updates: Usually 24-48 hours

### Android Submission

1. [ ] Build release AAB
2. [ ] Upload to Play Console
3. [ ] Complete store listing
4. [ ] Set up pricing & distribution
5. [ ] Complete content rating
6. [ ] Complete data safety section
7. [ ] Add release notes
8. [ ] Submit for review

**Expected Timeline:**
- Review time: 1-3 days typically
- First app: Might take 3-7 days

## Post-Submission

### After Approval

- [ ] Test published version
- [ ] Set up analytics (if not already)
- [ ] Monitor crash reports
- [ ] Monitor user reviews
- [ ] Respond to user feedback
- [ ] Plan updates based on feedback

### Marketing (Optional)

- [ ] Share on social media
- [ ] Create Product Hunt listing
- [ ] Write blog post about launch
- [ ] Submit to app review sites
- [ ] Create demo video for YouTube
- [ ] Update website with App Store links

### Monitoring

- [ ] Check for crashes daily
- [ ] Monitor API costs
- [ ] Track user acquisition
- [ ] Read user reviews
- [ ] Plan feature updates

## Common Rejection Reasons & How to Avoid

### iOS

**Guideline 2.1 - App Completeness**
- ❌ App crashes on launch
- ✅ Test thoroughly before submission

**Guideline 4.0 - Design**
- ❌ Placeholder content or broken links
- ✅ Ensure all features work, no "Coming Soon"

**Guideline 5.1.1 - Data Collection and Storage**
- ❌ Missing privacy policy
- ✅ Have a comprehensive privacy policy

**Guideline 2.3.1 - Accurate Metadata**
- ❌ Screenshots don't match app
- ✅ Use actual app screenshots

### Android

**Inappropriate Content**
- ❌ Misleading screenshots or descriptions
- ✅ Accurate representation of app

**Broken Functionality**
- ❌ App doesn't work as described
- ✅ Test all features before submission

**Missing Privacy Policy**
- ❌ Required if collecting any data
- ✅ Link to hosted privacy policy

## Emergency Procedures

### App Crashes After Launch

1. Prepare hotfix immediately
2. Increment build number
3. Submit expedited review (if critical)
4. Communicate with affected users via updates

### API Key Leaked

1. Rotate API key immediately
2. Update app with new key
3. Submit emergency update
4. Consider backend proxy for future

### High API Costs

1. Add rate limiting
2. Add caching layer
3. Consider usage limits per user
4. Add analytics to track usage patterns

## Resources

- [Apple Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Policy](https://play.google.com/about/developer-content-policy/)
- [App Store Connect](https://appstoreconnect.apple.com/)
- [Google Play Console](https://play.google.com/console)
- [Capacitor Docs](https://capacitorjs.com/docs)

---

**Remember:** First submission might get rejected. It's normal! Read the feedback, make adjustments, and resubmit. Don't give up!

Good luck! 🚀
