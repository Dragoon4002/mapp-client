# Fix: File Watchers Limit Reached

## Error
```
Error: ENOSPC: System limit for number of file watchers reached
```

## Solution

You need to increase the system's file watcher limit. Run these commands:

### Option 1: Temporary Fix (Until Reboot)
```bash
sudo sysctl fs.inotify.max_user_watches=524288
sudo sysctl -p
```

### Option 2: Permanent Fix (Survives Reboot)
```bash
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### Option 3: Run Without File Watching (Workaround)
If you can't run sudo commands, use this workaround:

```bash
# Start Expo without file watching
WATCHMAN_DISABLE_WATCHER=1 npx expo start

# Or use web mode (uses fewer watchers)
npm run web
```

## Why This Happens

React Native projects have many files in `node_modules`, and the default Linux limit (8192 or 65536) is too low. Modern projects typically need 524288 watchers.

## Verify the Fix

Check current limit:
```bash
cat /proc/sys/fs/inotify/max_user_watches
```

Should show `524288` after applying the fix.

## After Fixing

Once you've increased the limit, restart Expo:
```bash
npx expo start
```

The WalletConnect integration fix is already in place - you just need to resolve the file watcher issue to test it!
