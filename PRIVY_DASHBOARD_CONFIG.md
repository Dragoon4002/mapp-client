# Privy Dashboard Configuration

## ✅ Your Client Information

**Mobile App Client ID:** `client-WY6UJU7nk2Q8dcHmrccnn8GodeYdMCwa4qwQ6FMvp8ojL` ✅ (Already added to app.json)

**Web App Client ID:** `client-WY6UJU7nk2Q8dcHmrccnn8GodeYdMCwa4qxjposy78BkM` (Not needed for mobile)

## 🔧 Configuration Needed

Go to your Privy Dashboard → **Default mobile app client** → Click **"Edit"**

### 1. App Identifiers

Click "Add" under "App identifiers" and add **BOTH** of these:

```
host.exp.Exponent
```
↑ This is for **Expo Go** (testing in development)

```
com.mantle.app
```
↑ This is for **development builds** (when you build the app)

**Why both?**
- Use `host.exp.Exponent` when testing with Expo Go app
- Use `com.mantle.app` when you build a development build or production app

### 2. URL Schemes

Click "Add" under "URL schemes" and add **BOTH** of these:

```
exp
```
↑ This is for **Expo Go**

```
myapp
```
↑ This is for **your app** (matches the `scheme` in app.json)

**Why both?**
- `exp` is used by Expo Go for deep linking
- `myapp` is your custom scheme from app.json

## 📱 How to Find Your Application ID

If you need to verify your Application ID:

### For Expo Go:
1. Start your app: `npm start`
2. Scan QR code with Expo Go
3. The Application ID will always be: `host.exp.Exponent`

### For Development Build:
1. Run: `npx expo run:ios` or `npx expo run:android`
2. Check the Metro output or logs
3. Should be: `com.mantle.app` (from your app.json bundleIdentifier/package)

## 🎯 Final Dashboard Settings

Your **Default mobile app client** should have:

```
App identifiers:
✓ host.exp.Exponent
✓ com.mantle.app

URL schemes:
✓ exp
✓ myapp
```

## ⚠️ Common Mistakes

❌ **Don't add URLs** - Add identifiers only (no `https://`)
❌ **Don't add extra characters** - Copy exactly as shown above
❌ **Don't forget to save** - Click "Save" after adding each one

## ✅ After Configuration

Once you've added these to the Privy Dashboard:

1. **No need to restart** - Changes take effect immediately
2. **Test with Expo Go first**:
   ```bash
   npm start
   # Scan QR code
   # Go to Profile tab
   # Click "Connect Wallet"
   ```

3. **If it works**, you're done! 🎉

4. **If login modal doesn't open**, check:
   - Did you click "Save" in Privy Dashboard?
   - Is Client ID correct in app.json?
   - Try restarting the dev server: `npm start`

## 📸 Visual Guide

Your Privy Dashboard should look like this:

```
Default mobile app client                    [Edit]
├─ Client ID: client-WY6UJU7nk2Q8dcHmrccnn8GodeYdMCwa4qwQ6FMvp8ojL
├─ App identifiers:
│  ├─ host.exp.Exponent
│  └─ com.mantle.app
└─ URL schemes:
   ├─ exp
   └─ myapp
```

## 🚀 Ready to Test!

After adding these values:
1. Save in Privy Dashboard
2. Run `npm start`
3. Open app and go to Profile tab
4. Click "Connect Wallet"
5. Login should work! ✨
