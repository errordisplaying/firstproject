# Privacy Policy Template for Sous Chef

**⚠️ IMPORTANT: This is a template. You must customize it and host it on a public URL before submitting to app stores.**

---

# Privacy Policy for Sous Chef

**Last Updated: [INSERT DATE]**

## Introduction

Sous Chef ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how our mobile application handles your data.

## Information We Collect

### Information You Provide

- **API Key**: You may provide your own Anthropic API key to use the app's AI features. This key is stored locally on your device and is never transmitted to our servers.

- **Recipe Data**: Ingredients you enter and recipes you create are stored locally on your device for your convenience.

- **Test Kitchen Sessions**: Your cooking iterations and notes are stored locally on your device.

### Information We Don't Collect

We do NOT collect, store, or transmit:
- Personal information (name, email, phone number, etc.)
- Location data
- Contact lists
- Photos or media (unless you explicitly share them)
- Payment information
- Analytics or tracking data

## How We Use Your Information

Your data is used exclusively on your device to:
- Generate recipe suggestions based on your ingredients
- Store your Test Kitchen sessions locally
- Communicate with the Anthropic API using your provided API key

## Third-Party Services

### Anthropic API

When you use recipe search or Test Kitchen features, the app communicates with Anthropic's Claude API:

- **What is sent**: Your ingredient lists and cooking queries
- **Purpose**: To generate recipe suggestions and cooking advice
- **Their privacy policy**: [https://www.anthropic.com/privacy](https://www.anthropic.com/privacy)

### Unsplash

The app displays food images from Unsplash:

- **What is sent**: Recipe names (to fetch relevant images)
- **Purpose**: To enhance the visual experience
- **Their privacy policy**: [https://unsplash.com/privacy](https://unsplash.com/privacy)

**Important**: No personal information is shared with these services.

## Data Storage

All your data is stored locally on your device using:
- **iOS**: Capacitor Preferences (secure local storage)
- **Android**: Capacitor Preferences (secure local storage)
- **Web**: Browser localStorage

Your data is never:
- Uploaded to our servers (we don't have any!)
- Shared with third parties (except Anthropic for AI processing)
- Used for advertising or tracking

## Data Security

We implement security measures to protect your data:

- API keys are stored securely on your device
- No server-side data storage
- HTTPS connections for all API calls
- No analytics or tracking SDKs

However, no method of electronic storage is 100% secure. Use a strong device passcode and keep your device updated.

## Your Rights

You have the right to:

- **Access**: View all data stored by the app (it's all visible in the UI)
- **Delete**: Uninstall the app to remove all local data
- **Control**: Choose whether to provide an API key
- **Export**: Use the Test Kitchen export feature to save your sessions

## Children's Privacy

Sous Chef is suitable for users of all ages. We do not knowingly collect personal information from children under 13. If you believe a child has provided information, please contact us.

## Changes to This Policy

We may update this Privacy Policy from time to time. We will notify you of changes by:
- Updating the "Last Updated" date
- Displaying a notice in the app (if significant changes)

## Your API Key

**Important**: Your Anthropic API key is YOUR responsibility:

- Keep it secure and private
- Don't share it with others
- Monitor your API usage and costs
- Rotate it if you suspect it's been compromised

We are not responsible for charges incurred from API key usage.

## International Users

Sous Chef can be used worldwide. The Anthropic API is operated by Anthropic PBC, a US company. By using the app, you consent to your data being processed in accordance with Anthropic's privacy policy.

## Contact Us

If you have questions about this Privacy Policy, please contact:

**Email**: [YOUR EMAIL]
**Website**: [YOUR WEBSITE]

---

## Checklist Before Publishing

Before using this privacy policy:

- [ ] Replace [INSERT DATE] with current date
- [ ] Replace [YOUR EMAIL] with your support email
- [ ] Replace [YOUR WEBSITE] with your website (or remove if N/A)
- [ ] Review entire policy to ensure accuracy
- [ ] Host this policy on a public URL (GitHub Pages, your website, etc.)
- [ ] Add the URL to your App Store listings
- [ ] Add the URL in your app's settings (optional but recommended)
- [ ] Keep a dated copy of each version

## Where to Host Your Privacy Policy

**Free Options:**
1. **GitHub Pages**: Create a public repo, add this as README.md
2. **Google Sites**: Free website builder
3. **WordPress.com**: Free tier available
4. **Medium**: Post as an article
5. **Notion**: Share a public page

**Example GitHub Pages Setup:**
```bash
# Create a new repo: your-username/sous-chef-privacy
# Add PRIVACY-POLICY.md
# Enable GitHub Pages in repo settings
# Your URL will be: https://your-username.github.io/sous-chef-privacy
```

## Sample App Store Text

**Privacy Policy URL:**
```
https://your-username.github.io/sous-chef-privacy
```

**Privacy Practices Summary (iOS):**
```
Sous Chef does not collect any personal data. Your API key and cooking data
are stored locally on your device only. Recipe queries are sent to Anthropic's
Claude API for processing. No tracking or analytics are used.
```

**Data Safety (Android):**
```
✓ No data shared with third parties
✓ No data collected
✓ Data is encrypted in transit
✓ You can request data deletion by uninstalling the app
```

---

**Remember**: App stores require a privacy policy even if you don't collect data. This template provides the transparency users and stores expect.
