/**
 * API Service
 * Centralized API client for backend communication
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Helper function to handle API responses
 */
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.status = response.status;
    error.data = data;
    throw error;
  }
  
  return data;
};

/**
 * Get auth token from localStorage
 */
const getToken = () => localStorage.getItem('token');

/**
 * Get session ID for guest cart
 */
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

/**
 * Default headers for API requests
 */
const getHeaders = (requiresAuth = false) => {
  const headers = {
    'Content-Type': 'application/json',
    'X-Session-Id': getSessionId(),
  };
  
  if (requiresAuth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// ==================== AUTH API ====================

export const authAPI = {
  /**
   * Register new user
   */
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  /**
   * Login user
   */
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  /**
   * Get current user profile
   */
  getMe: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  /**
   * Logout user
   */
  logout: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  /**
   * Refresh token
   */
  refreshToken: async (refreshToken) => {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ refreshToken }),
    });
    return handleResponse(response);
  },

  /**
   * Forgot password
   */
  forgotPassword: async (email) => {
    const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email }),
    });
    return handleResponse(response);
  },

  /**
   * Reset password
   */
  resetPassword: async (token, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/reset-password/${token}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ password, confirmPassword: password }),
    });
    return handleResponse(response);
  },
};

// ==================== USER API ====================

export const userAPI = {
  /**
   * Update user profile
   */
  updateProfile: async (profileData) => {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(profileData),
    });
    return handleResponse(response);
  },

  /**
   * Get user addresses
   */
  getAddresses: async () => {
    const response = await fetch(`${API_BASE_URL}/users/addresses`, {
      method: 'GET',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  /**
   * Add new address
   */
  addAddress: async (addressData) => {
    const response = await fetch(`${API_BASE_URL}/users/addresses`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(addressData),
    });
    return handleResponse(response);
  },

  /**
   * Get wishlist
   */
  getWishlist: async () => {
    const response = await fetch(`${API_BASE_URL}/users/wishlist`, {
      method: 'GET',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  /**
   * Add to wishlist
   */
  addToWishlist: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/users/wishlist`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },
};

// ==================== PRODUCT API ====================

export const productAPI = {
  /**
   * Get all products with filters
   */
  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/products?${queryString}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Get product by ID
   */
  getProductById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Get product by slug
   */
  getProductBySlug: async (slug) => {
    const response = await fetch(`${API_BASE_URL}/products/slug/${slug}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Get featured products
   */
  getFeaturedProducts: async (limit = 8) => {
    const response = await fetch(`${API_BASE_URL}/products/featured/list?limit=${limit}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Get related products
   */
  getRelatedProducts: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}/related`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Add product review
   */
  addReview: async (id, reviewData) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}/reviews`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(reviewData),
    });
    return handleResponse(response);
  },
};

// ==================== CATEGORY API ====================

export const categoryAPI = {
  /**
   * Get all categories
   */
  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/categories`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Get category tree
   */
  getCategoryTree: async () => {
    const response = await fetch(`${API_BASE_URL}/categories/tree`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Get category by slug
   */
  getCategoryBySlug: async (slug, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/categories/slug/${slug}?${queryString}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },
};

// ==================== CART API ====================

export const cartAPI = {
  /**
   * Get cart
   */
  getCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Add item to cart
   */
  addItem: async (productId, quantity = 1, variant = null) => {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity, variant }),
    });
    return handleResponse(response);
  },

  /**
   * Update item quantity
   */
  updateItemQuantity: async (productId, quantity, variantSku = null) => {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity, variantSku }),
    });
    return handleResponse(response);
  },

  /**
   * Remove item from cart
   */
  removeItem: async (productId, variantSku = null) => {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: 'DELETE',
      headers: getHeaders(),
      body: JSON.stringify({ productId, variantSku }),
    });
    return handleResponse(response);
  },

  /**
   * Clear cart
   */
  clearCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  /**
   * Apply coupon
   */
  applyCoupon: async (code) => {
    const response = await fetch(`${API_BASE_URL}/cart/coupon`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ code }),
    });
    return handleResponse(response);
  },

  /**
   * Merge guest cart after login
   */
  mergeCart: async (sessionId) => {
    const response = await fetch(`${API_BASE_URL}/cart/merge`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({ sessionId }),
    });
    return handleResponse(response);
  },
};

// ==================== ORDER API ====================

export const orderAPI = {
  /**
   * Create new order
   */
  createOrder: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(orderData),
    });
    return handleResponse(response);
  },

  /**
   * Get user orders
   */
  getOrders: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/orders?${queryString}`, {
      method: 'GET',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  /**
   * Get order by ID
   */
  getOrderById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      method: 'GET',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  /**
   * Cancel order
   */
  cancelOrder: async (id, reason) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}/cancel`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify({ reason }),
    });
    return handleResponse(response);
  },
};

// ==================== AUTH UTILITIES ====================

export const authUtils = {
  /**
   * Save auth data to localStorage
   */
  setAuth: (token, refreshToken, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
  },

  /**
   * Get auth data from localStorage
   */
  getAuth: () => {
    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');
    const user = localStorage.getItem('user');
    return {
      token,
      refreshToken,
      user: user ? JSON.parse(user) : null,
    };
  },

  /**
   * Clear auth data from localStorage
   */
  clearAuth: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('sessionId');
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export default {
  auth: authAPI,
  user: userAPI,
  product: productAPI,
  category: categoryAPI,
  cart: cartAPI,
  order: orderAPI,
  utils: authUtils,
};
