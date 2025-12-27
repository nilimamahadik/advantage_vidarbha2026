# Login Process Management Guide

## Overview

The login process is managed through **AuthContext** which provides centralized authentication state management across the application.

---

## Complete Login Flow

### 1. **Application Initialization** (AuthContext.jsx)

```
App Starts → useEffect runs → Check for existing token
   ↓
If token exists:
   → Validate token with API (verifyTokenApi)
   → If valid: Restore user session
   → If invalid: Clear all auth data
   ↓
Set loading = false (show app)
```

**Key Features:**

- ✅ Automatic session restoration on page reload
- ✅ Token validation on app start
- ✅ Prevents flash of login page for authenticated users

---

### 2. **User Login Process** (Login.jsx → AuthContext)

#### Step-by-step Flow:

```
1. User enters credentials
   ↓
2. Submit form → Call loginapi(credentials)
   ↓
3. Backend validates credentials
   ↓
4. Backend generates JWT token (expires in 1 day)
   - Payload: { id, phone }
   ↓
5. Backend returns: { success, token, user }
   ↓
6. Frontend stores:
   - localStorage.setItem("authToken", token)
   - Cookies.set("token", token, { expires: 1 })
   - localStorage.setItem("user", JSON.stringify(user))
   ↓
7. Context updates user state → setUser(user)
   ↓
8. Navigate to dashboard/requested page
```

#### Code Example (Login.jsx):

```jsx
const handleLogin = async (values) => {
  try {
    const response = await loginapi(values);

    if (response.data.success) {
      const { token, user } = response.data;

      // Validation
      if (!user.role) {
        message.error("Invalid user data");
        return;
      }

      // Store token (AuthContext will also do this, but explicit is good)
      localStorage.setItem("authToken", token);

      // Call context login
      login(user, token);

      // Navigate
      navigate("/dashboard", { replace: true });
    }
  } catch (error) {
    message.error("Login failed");
  }
};
```

---

### 3. **Session Management**

#### Token Storage Strategy:

| Storage             | Purpose                                       | Duration      |
| ------------------- | --------------------------------------------- | ------------- |
| localStorage        | Primary token storage, survives browser close | Until cleared |
| Cookies             | Auto-sent with API requests                   | 1 day         |
| localStorage (user) | User data for quick access                    | Until cleared |

#### Token Structure:

```javascript
// JWT Payload
{
  id: "user_id_here",
  phone: "1234567890",
  iat: 1735297200,  // Issued at
  exp: 1735383600   // Expires (1 day later)
}
```

---

### 4. **Protected Routes**

Use the `loading` state to prevent route flashing:

```jsx
import { useAuth } from "@/context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";
import { Spin } from "antd";

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Spin size="large" fullscreen />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};
```

---

### 5. **Logout Process**

```
User clicks logout
   ↓
Call logout() from AuthContext
   ↓
Clear all storage:
   - Cookies.remove("token")
   - localStorage.removeItem("authToken")
   - localStorage.removeItem("user")
   ↓
Set user state to null
   ↓
Navigate to /login
```

#### Code Example:

```jsx
const handleLogout = () => {
  logout(); // From AuthContext
  navigate("/login", { replace: true });
};
```

---

### 6. **Token Expiration Handling**

#### Automatic Check:

The axios interceptor (in api.js) handles 401 errors:

```javascript
axios.interceptors.response.use(
  (response) => response,
  async (err) => {
    if (err.response?.status === 401) {
      // Token expired or invalid
      Cookies.remove("token");
      localStorage.removeItem("user");
      localStorage.removeItem("selectedEvent");
      // Optionally redirect to login
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);
```

#### Manual Check:

```jsx
const { isTokenExpired } = useAuth();

if (isTokenExpired()) {
  logout();
  navigate("/login");
}
```

---

### 7. **API Request Flow**

```
Component calls API function
   ↓
axios interceptor adds token:
   headers: { Authorization: `Bearer ${token}` }
   ↓
Backend validates token
   ↓
If valid: Process request
If invalid: Return 401
   ↓
Frontend interceptor catches 401
   ↓
Clear session → Redirect to login
```

---

## Best Practices

### ✅ DO:

1. **Always validate user data** before storing in context
2. **Use the `loading` state** to prevent premature rendering
3. **Clear all storage** on logout (cookies + localStorage)
4. **Check token validity** on app initialization
5. **Handle 401 errors globally** via axios interceptors
6. **Store minimal data** in localStorage (no sensitive info)
7. **Use `replace: true`** in navigate to prevent back button issues

### ❌ DON'T:

1. Store passwords in localStorage/cookies
2. Trust frontend token validation alone (always validate on backend)
3. Expose sensitive user data in JWT payload
4. Forget to handle token expiration
5. Mix authentication logic across multiple components

---

## Security Considerations

### 🔒 Current Implementation:

- ✅ JWT tokens with 1-day expiration
- ✅ HttpOnly cookies (SameSite: Strict)
- ✅ Token validation on app load
- ✅ Automatic session cleanup on 401
- ✅ Phone number in JWT payload (for user identification)

### 🔐 Recommended Enhancements:

1. **Refresh Token Pattern**: Add longer-lived refresh tokens
2. **HTTPS Only**: Ensure all requests use HTTPS in production
3. **CSRF Protection**: Add CSRF tokens for state-changing operations
4. **Rate Limiting**: Implement on login endpoint
5. **2FA**: Add two-factor authentication option

---

## Common Issues & Solutions

### Issue 1: User logged out on page refresh

**Cause**: Token not stored in localStorage  
**Solution**: Ensure `localStorage.setItem("authToken", token)` is called

### Issue 2: Infinite redirect loop

**Cause**: Protected route checking auth before initialization completes  
**Solution**: Use the `loading` state to show spinner during initialization

### Issue 3: 401 errors despite valid login

**Cause**: Token not being sent with requests  
**Solution**: Check axios interceptor is adding Authorization header

### Issue 4: Token expired but user still logged in

**Cause**: Frontend not checking token expiration  
**Solution**: Use `isTokenExpired()` helper or rely on backend 401 responses

---

## Context API Reference

### Available Values:

```javascript
const {
  user, // Current user object or null
  isAuthenticated, // Boolean: !!user
  loading, // Boolean: initialization in progress
  login, // Function: (userData, token) => void
  logout, // Function: () => void
  isTokenExpired, // Function: () => boolean
} = useAuth();
```

### User Object Structure:

```javascript
{
  id: "user_id",
  _id: "user_id",
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  role: "organizer",
  organization: "Company Name",
  avatar: "avatar_url",
  status: "active"
}
```

---

## Testing Checklist

- [ ] Fresh login works correctly
- [ ] Page reload maintains session
- [ ] Token expiration triggers logout
- [ ] Invalid token clears session
- [ ] Protected routes redirect to login when unauthenticated
- [ ] Logout clears all stored data
- [ ] Navigation works correctly after login
- [ ] Multiple tabs sync authentication state
- [ ] Backend 401 responses handled correctly
- [ ] Loading state prevents UI flash

---

## Summary

The login process is managed through a centralized **AuthContext** that:

1. ✅ Validates tokens on app load
2. ✅ Stores authentication data securely
3. ✅ Provides global auth state
4. ✅ Handles token expiration
5. ✅ Manages session lifecycle

All components should use `useAuth()` hook to access authentication functionality rather than managing their own state.
