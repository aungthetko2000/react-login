import { createContext, useContext, useState } from "react";
import { authService } from "../services/authService";

export interface AuthContextType {
    user: any | null;
    permissions: string[];
    roles: string[];
    login: (email: string, password: string) => Promise<void>;
    isAuthenticated: boolean;
    hasPermission: (requiredPermissions: string) => boolean;
    hasAnyPermission: (requiredPermissions: string[]) => boolean;
    hasAllPermissions: (requiredPermissions: string[]) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: any) => {
    const [user, setUser] = useState(null);
    const [permissions, setPermissions] = useState<string[]>([]);
    const [roles, setRoles] = useState([]);

    const login = async (email: string, password: string) => {
        const {
            user: loggedInUser,
            permissions: userPermissions,
            roles: userRoles,
        } = await authService.login(email, password); // Destructure response
        setUser(loggedInUser);
        setPermissions(userPermissions);
        setRoles(userRoles);
    };

    const hasPermission = (permission: string): boolean => {
        return permissions.includes(permission);
    };

    const hasAnyPermission = (requiredPermissions: string[]): boolean => {
        return requiredPermissions.some(perm => permissions.includes(perm));
    };

    const hasAllPermissions = (requiredPermissions: string[]): boolean => {
        return requiredPermissions.every((perm: string) => permissions.includes(perm));
    };

    const value: AuthContextType = {
        user,
        permissions,
        roles,
        login,
        isAuthenticated: !!user,
        hasAnyPermission,
        hasAllPermissions,
        hasPermission,
    };
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
