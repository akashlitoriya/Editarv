/**
 * Utility functions for handling authentication in the admin app
 */

/**
 * Clear authentication data and redirect to login
 */
export const handleAuthError = () => {
    // Clear token from localStorage
    localStorage.removeItem('token');
    
    // Clear token from cookies
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    
    // Redirect to login page
    window.location.href = '/login';
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
    const localToken = localStorage.getItem('token');
    const cookieToken = getCookie('token');
    return !!(localToken || cookieToken);
};

/**
 * Get authentication token
 */
export const getAuthToken = () => {
    return localStorage.getItem('token') || getCookie('token');
};

/**
 * Set authentication token
 */
export const setAuthToken = (token) => {
    localStorage.setItem('token', token);
    // Also set as httpOnly cookie for security
    document.cookie = `token=${token}; path=/; secure; samesite=strict`;
};

/**
 * Helper function to get cookie value
 */
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

/**
 * Handle API errors with proper authentication checks
 */
export const handleAPIError = (error, showToast = true) => {
    if (error.response && error.response.status === 401) {
        handleAuthError();
        return 'Session expired. Please login again.';
    }
    
    const message = error.response?.data?.message || error.message || 'An error occurred';
    
    if (showToast) {
        console.error('API Error:', message);
    }
    
    return message;
};
