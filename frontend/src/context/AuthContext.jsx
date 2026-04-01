import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(() => {
        const savedUser = localStorage.getItem('userInfo');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, role) => {
        // Simulated login that assigns the selected role
        const mockUser = {
            name: email.split('@')[0],
            email,
            role: role // 'admin', 'employee', 'customer'
        };
        setUserInfo(mockUser);
        localStorage.setItem('userInfo', JSON.stringify(mockUser));
    };

    const logout = () => {
        setUserInfo(null);
        localStorage.removeItem('userInfo');
    };

    return (
        <AuthContext.Provider value={{ userInfo, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
