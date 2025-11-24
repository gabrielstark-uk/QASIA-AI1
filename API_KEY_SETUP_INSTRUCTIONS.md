# API Key Setup Instructions

## Quick Start

Your QASIA security platform automatically generates a master API key on startup for protected features like music broadcasting and live transmission.

### Step 1: Get Your Master API Key

**Option A: From Console (First Time)**
1. **Check the Quantum Backend logs** when it starts
2. **Look for the banner with 🔐 QASIA MASTER API KEY GENERATED**
3. **Copy the displayed API key** from the console output
4. **Save it securely** - this is your master key

**Option B: From Security Settings UI**
1. **Open the application** in your browser (http://localhost:3000)
2. **Click the dropdown menu** (three horizontal lines) in the top navigation
3. **Select "Security Settings"** from the dropdown
4. **Click "Retrieve Master API Key"** button
5. **Your API key will be automatically saved** to your browser

### Step 2: Start Using Protected Features

Once your API key is retrieved and saved:
- ✓ Music broadcasting will work
- ✓ Live transmission intercom will work
- ✓ All other protected endpoints will accept your requests

### Security Features

**Master API Key:**
- Auto-generated on first server startup
- Has full admin permissions (read, write, admin)
- Stored server-side in `security_config.json`
- Automatically saved to browser localStorage when retrieved
- Can be retrieved multiple times from localhost only

**Protection:**
- Master key can only be retrieved from localhost (127.0.0.1)
- All mutation endpoints (POST/PUT/DELETE) require valid API keys
- Failed authentication attempts are logged
- Rate limiting and intrusion detection active

### Troubleshooting

**Error: "API authentication required"**
- Go to Security Settings and click "Retrieve Master API Key"
- Make sure it's saved (you should see "API Key Configured" status)
- Refresh the page if needed

**Lost Your Key?**
- Click "Retrieve Master API Key" in Security Settings
- The same master key will be returned (it persists across restarts)
- Or check the `security_config.json` file for the master_api_key field

### Technical Details

**API Key Format:**
- 64-character hexadecimal string
- Example: `a3f2e1d4c5b6a7f8e9d0c1b2a3f4e5d6...`

**Usage:**
- Automatically included in all protected requests via `X-API-Key` header
- Managed by `frontend/react/src/api/authConfig.js`
- Validated by `security_manager.py` on the backend
- Auto-generated on server startup, persists in `security_config.json`

**Permissions:**
- `read`: Access GET endpoints
- `write`: Access POST/PUT/DELETE endpoints
- `admin`: Full system access, retrieve master key

**Key Management:**
- **Auto-generated:** System creates master key on first startup
- **Persistent:** Key survives server restarts (stored in security_config.json)
- **Retrievable:** Can get the key anytime from localhost via Security Settings
- **Single Master:** One master key for the entire system

### Security Best Practices

1. **Never share your master API key** with anyone
2. **Store it securely** (it's in your browser storage by default)
3. **Only retrieve from localhost** - remote access is blocked
4. **Backup security_config.json** to preserve your key
5. **Delete security_config.json to regenerate** if you need a new key

## Need Help?

If you encounter issues:
1. Check browser console for errors (F12)
2. Verify the Quantum Backend is running (port 5003)
3. Ensure you're accessing from localhost
4. Try clearing browser cache and regenerating the key

---

**Platform:** QASIA v2.0 - Quantum Security & Audio Intelligence AI
**Security Manager:** Enabled with rate limiting and intrusion detection
