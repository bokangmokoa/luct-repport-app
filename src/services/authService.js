// Mock service — replace with real API calls later
export const login = async (email, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    if (email && password) {
        return {
            token: 'fake-jwt-token',
            user: { email, role: 'student' }
        };
    }
    throw new Error('Invalid credentials');
};

export const register = async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { message: 'User registered successfully' };
};