import api from "./api"

export const authService = {
    login: async (email: string, password: string) => {
        try {
            const response = await api.post('/login', { email, password });
            const { accessToken, refreshToken, permissions, roles, userInfo } = response.data;

            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('permissions', JSON.stringify(permissions));
            localStorage.setItem('roles', JSON.stringify(roles));
            localStorage.setItem('user', JSON.stringify(userInfo));

            return {
                user: userInfo,
                permissions,
                roles,
                accessToken,
            };
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Login failed');
        }
    },

    getPermissions: () => {
        const permissions = localStorage.getItem('permissions');
        return permissions ? JSON.parse(permissions) : [];
    },

    getRoles: () => {
        const roles = localStorage.getItem('roles');
        return roles ? JSON.parse(roles) : [];
    },

     hasPermission: (permission: any) => {
        const permissions = authService.getPermissions();
        return permissions.includes(permission);
    },

    hasAnyPermission: (requiredPermissions: any[]) => {
        const permissions = authService.getPermissions();
        return requiredPermissions.some(perm => permissions.includes(perm));
    },

    hasAllPermissions: (requiredPermissions: any[]) => {
        const permissions = authService.getPermissions();
        return requiredPermissions.every(perm => permissions.includes(perm));
    },
}