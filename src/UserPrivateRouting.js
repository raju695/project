import React from "react";
import { Navigate } from "react-router-dom";

const UserPrivateRouting = ({ children }) => {
    const isAuthenticated = localStorage.getItem('AdminLogin') === 'false';

    if (!isAuthenticated) {
        return <Navigate to='/' />;
    }

    return children;  // Use 'children' instead of 'Children'
};

export default UserPrivateRouting;