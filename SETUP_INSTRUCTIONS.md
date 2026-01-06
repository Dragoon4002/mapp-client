# Privy Setup Instructions - EXACT STEPS

Follow these steps **exactly** to complete the Privy integration.

## ✅ Step 1: Get Your Client ID

1. Open your browser and go to: **https://dashboard.privy.io**

2. Log in to your Privy account

3. Click on your app with ID: `cmjzy5joq038nl80citba1zbs`

4. In the left sidebar, click **"Settings"**

5. Click the **"Clients"** tab

6. You should see a Client ID that starts with `client-`
   - Example: `client-abc123def456`

7. **Copy this Client ID** - you'll need it in the next step

## ✅ Step 2: Update app.json

1. Open the file: `app.json`

2. Find this section:
   ```json
   "extra": {
     "privyAppId": "cmjzy5joq038nl80citba1zbs",
     "privyClientId": "<your-privy-client-id>",
   ```

3. Replace `<your-privy-client-id>` with the actual Client ID you copied
   ```json
   "extra": {
     "privyAppId": "cmjzy5joq038nl80citba1zbs",
     "privyClientId": "client-abc123def456",
   ```

4. Save the file

## ✅ Step 3: Configure Privy Dashboard

Now you need to tell Privy which app identifiers and URL schemes are allowed.

### A. Find Your Application ID

1. In your terminal, run:
   ```bash
   npm start
   ```

2. When the app starts, check the Metro bundler output
   - Look for "Application ID" or similar
   - **For Expo Go**: It will be `host.exp.Exponent`
   - **For development builds**: It will be `com.mantle.app`

### B. Add to Privy Dashboard

1. Go back to **Privy Dashboard → Settings → Clients**

2. Find the section: **"Allowed app identifiers"**
   - Click "Add"
   - Enter: `host.exp.Exponent` (for Expo Go testing)
   - Click "Add" again
   - Enter: `com.mantle.app` (for development builds)
   - Click "Save"

3. Find the section: **"Allowed app URL schemes"**
   - Click "Add"
   - Enter: `exp` (for Expo Go)
   - Click "Add" again
   - Enter: `myapp` (your app's custom scheme)
   - Click "Save"

## ✅ Step 4: Test the Integration

1. Make sure your dev server is running:
   ```bash
   npm start
   ```

2. Open the app on your device/simulator

3. Navigate to the **Profile** tab

4. You should see: "Welcome to Mantle App" with a "Connect Wallet" button

5. Click **"Connect Wallet"**

6. The Privy login modal should appear

7. Try logging in with:
   - Email (enter your email, get a code)
   - Wallet (connect MetaMask or other wallet)
   - Apple (if on iOS)
   - Google

8. After logging in, you should see:
   - Your user information
   - Email or wallet address
   - User ID
   - "Disconnect" button

## ✅ Step 5: Verify Everything Works

### Test Checklist:

- [ ] App starts without errors
- [ ] Profile tab shows login screen when not authenticated
- [ ] "Connect Wallet" button is visible
- [ ] Clicking button opens Privy modal
- [ ] Can login with email
- [ ] Can login with wallet
- [ ] After login, user profile displays
- [ ] User email/wallet address shows correctly
- [ ] Disconnect button works
- [ ] After disconnect, returns to login screen

## 🚨 Common Issues

### Issue 1: "Privy App ID not found"
- **Fix**: Make sure `app.json` has `privyAppId` in the `extra` section
- Restart the dev server after changing app.json

### Issue 2: Login modal doesn't open
- **Fix**: Check that you added your Application ID to Privy Dashboard
- Make sure URL scheme is added to Privy Dashboard
- Check console for errors

### Issue 3: "Invalid client ID"
- **Fix**: Make sure Client ID starts with `client-`
- Double-check you copied it correctly from dashboard
- Update `app.json` and restart dev server

### Issue 4: Polyfill errors
- **Fix**: Make sure `package.json` has `"main": "entrypoint.js"`
- Make sure `entrypoint.js` exists
- Check that polyfills are in correct order

### Issue 5: "PrivyElements is not a component"
- **Fix**: Make sure you have `@privy-io/expo` version 0.58.1 or higher
- Run `npm install @privy-io/expo@latest`

## 📱 Testing on Different Platforms

### Expo Go (Easiest)
```bash
npm start
# Scan QR code with Expo Go app
```
- Use Application ID: `host.exp.Exponent`
- Use URL scheme: `exp`

### iOS Development Build
```bash
npm run ios
```
- Use Application ID: `com.mantle.app`
- Use URL scheme: `myapp`

### Android Development Build
```bash
npm run android
```
- Use Application ID: `com.mantle.app`
- Use URL scheme: `myapp`

## 🎉 Success!

If you can login and see your user profile, the integration is working correctly!

## Next Steps

Once basic authentication works:

1. **Embedded Wallets**: Privy can create embedded wallets for users
2. **Transaction Signing**: Use Privy wallets to sign transactions
3. **Token Operations**: Fetch balances and send tokens
4. **Multi-Account**: Link multiple login methods to one account

See `PRIVY_INTEGRATION.md` for advanced usage.

## Need Help?

- Check console for error messages
- Look at `PRIVY_FIXES.md` to see what was changed
- Read `PRIVY_INTEGRATION.md` for architecture details
- Visit: https://docs.privy.io
- Join Privy Discord: https://discord.gg/privy
