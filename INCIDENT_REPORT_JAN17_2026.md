# Incident Report - January 17, 2026

## Summary
Two critical issues were identified and resolved that prevented user registration and campaign deletion operations when accessing the application from a network IP address.

---

## Incident 1: CORS Policy Blocking Registration

### Severity
**Critical** - Blocks user registration functionality

### Description
When accessing the frontend from `http://192.168.1.123:3000`, POST requests to `http://localhost:5000/api/auth/register` were rejected by the browser's CORS (Cross-Origin Resource Sharing) policy.

### Error Message
```
Access to fetch at 'http://localhost:5000/api/auth/register' from origin 'http://192.168.1.123:3000' 
has been blocked by CORS policy: Response to preflight request doesn't pass access control check: 
The 'Access-Control-Allow-Origin' header has a value 'http://localhost:3000' that is not equal to the supplied origin.
```

### Root Cause
The server's CORS configuration in [server.js](server.js) was hardcoded to accept only `http://localhost:3000`:
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
```

When the frontend accessed from a different origin (192.168.1.123), the CORS preflight request failed, blocking all cross-origin API calls.

### Solution
Updated CORS configuration to accept multiple origins dynamically:
- `http://localhost:3000` (development)
- `http://127.0.0.1:3000` (loopback)
- `http://192.168.1.123:3000` (network IP)
- Environment variable `CLIENT_URL` (production)

**File Modified:** [server.js](server.js#L18-L32)

The server now validates incoming origins against an allowlist before accepting requests.

---

## Incident 2: Missing Authentication Token on Campaign Deletion

### Severity
**Critical** - Blocks campaign deletion functionality

### Description
Campaign deletion requests failed with "Invalid or expired token" error even when user was authenticated. The token was null when passed to the API.

### Error Message
```
CampaignList.js:23  Failed to delete campaign: Error: Invalid or expired token. Please login again.
    at deleteCampaign (campaignService.js:119:1)
    at async handleDelete (CampaignList.js:20:1)
```

### Root Cause
Token retrieval inconsistency in [CampaignList.js](src/components/Dashboard/CampaignList.js#L11):
```javascript
// INCORRECT: Looking for 'token' key
const token = localStorage.getItem('token');
```

However, [AuthContext.js](src/context/AuthContext.js#L9) stores the token under `'authToken'`:
```javascript
const [authToken, setAuthToken] = useState(localStorage.getItem('authToken') || null);
```

This mismatch resulted in `token` always being `null`, causing authentication headers to be missing from the DELETE request.

### Solution
Updated [CampaignList.js](src/components/Dashboard/CampaignList.js#L11) to:
1. Use `authToken` from AuthContext (source of truth)
2. Fall back to localStorage with correct key name
```javascript
const { user, authToken } = useAuth();
const token = authToken || localStorage.getItem('authToken');
```

**File Modified:** [src/components/Dashboard/CampaignList.js](src/components/Dashboard/CampaignList.js#L7-L11)

---

## Impact Assessment

| Incident | Affected Features | Users Impacted | Status |
|----------|------------------|---------------|--------|
| CORS Error | User Registration | Network IP access | **RESOLVED** |
| Token Mismatch | Campaign Deletion | All authenticated users | **RESOLVED** |

---

## Verification Steps

1. **CORS Fix Verification**
   - Access frontend from `http://192.168.1.123:3000`
   - Attempt user registration
   - Verify preflight request succeeds and registration completes

2. **Token Fix Verification**
   - Log in to authenticated account
   - Create a test campaign
   - Delete the campaign
   - Verify deletion succeeds without "Invalid token" error

---

## Recommendations

1. **Add standardized token key constant** - Create a shared constant in `src/utils/constants.js` for the auth token key name to prevent future mismatches
2. **Implement CI/CD tests** - Add integration tests for authenticated API endpoints before deployment
3. **Document CORS configuration** - Update deployment documentation with CORS setup requirements for different environments
4. **Review other services** - Audit remaining service files for similar token retrieval patterns to ensure consistency

---

## Timeline

| Time | Action |
|------|--------|
| 2026-01-17 | Issues identified during user testing with network IP access |
| 2026-01-17 | Root causes identified in CORS config and token retrieval logic |
| 2026-01-17 | Fixes applied to [server.js](server.js) and [CampaignList.js](src/components/Dashboard/CampaignList.js) |
| 2026-01-17 | Verification completed |

---

## Sign-Off

**Reported By:** Development Team  
**Date:** January 17, 2026  
**Resolution Status:** ✅ CLOSED
