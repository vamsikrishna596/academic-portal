import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const MOCK_USERS = [
    { id: 1, name: 'John Student', email: 'student@college.edu', role: 'student', balance: 0 },
    { id: 2, name: 'Jane Seller', email: 'seller@college.edu', role: 'student', balance: 150 },
    { id: 9, name: 'Admin User', email: 'admin@college.edu', role: 'admin', balance: 0 }
];

const MOCK_RESOURCES = [
    {
        id: 101,
        title: 'Data Structures Final Notes',
        subject: 'Computer Science',
        semester: 3,
        price: 50,
        sellerId: 2,
        sellerName: 'Jane Seller',
        status: 'approved',
        description: 'Comprehensive handwritten notes for DS inclusive of Trees and Graphs.',
        downloads: 12
    },
    {
        id: 102,
        title: 'Digital Electronics PyQ',
        subject: 'Electronics',
        semester: 4,
        price: 30,
        sellerId: 2,
        sellerName: 'Jane Seller',
        status: 'approved',
        description: 'Solved previous year questions from 2020-2024.',
        downloads: 8
    },
    {
        id: 103,
        title: 'Pending Math Notes',
        subject: 'Mathematics',
        semester: 1,
        price: 20,
        sellerId: 1,
        sellerName: 'John Student',
        status: 'pending',
        description: 'Calculus I Basic theorems.',
        downloads: 0
    }
];

const MOCK_TRANSACTIONS = [
    { id: 501, buyerId: 1, resourceId: 101, price: 50, commission: 5, date: '2024-12-01' }
];

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Current logged in user
    const [users, setUsers] = useState(MOCK_USERS);
    const [resources, setResources] = useState(MOCK_RESOURCES);
    const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);

    // Initialize from local storage if needed, but for demo, defaults are fine.
    // We will persist to keep state during the session.
    useEffect(() => {
        const storedUser = localStorage.getItem('app_user');
        if (storedUser) setUser(JSON.parse(storedUser));
    }, []);

    const login = (email, role) => {
        // specific mock login
        const foundUser = users.find(u => u.email === email && u.role === role);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem('app_user', JSON.stringify(foundUser));
            return true;
        }
        // Generic login for demo if email not in mock list
        const newUser = { id: Date.now(), name: email.split('@')[0], email, role, balance: 0 };
        setUsers([...users, newUser]);
        setUser(newUser);
        localStorage.setItem('app_user', JSON.stringify(newUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('app_user');
    };

    const uploadResource = (data) => {
        const newResource = {
            id: Date.now(),
            sellerId: user.id,
            sellerName: user.name,
            status: 'pending', // Requires admin approval
            downloads: 0,
            ...data
        };
        setResources([newResource, ...resources]);
        return newResource;
    };

    const approveResource = (id) => {
        setResources(resources.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    };

    const rejectResource = (id) => {
        setResources(resources.filter(r => r.id !== id));
    };

    const buyResource = (resource) => {
        if (!user) return false;

        const commission = resource.price * 0.1; // 10% Platform fee
        const sellerEarnings = resource.price - commission;

        const newTx = {
            id: Date.now(),
            buyerId: user.id,
            resourceId: resource.id,
            price: resource.price,
            commission,
            date: new Date().toISOString().split('T')[0]
        };

        setTransactions([newTx, ...transactions]);

        // Update seller balance
        setUsers(users.map(u =>
            u.id === resource.sellerId ? { ...u, balance: (u.balance || 0) + sellerEarnings } : u
        ));

        // Increment downloads
        setResources(resources.map(r =>
            r.id === resource.id ? { ...r, downloads: r.downloads + 1 } : r
        ));

        return true;
    };

    return (
        <AppContext.Provider value={{
            user, users, resources, transactions,
            login, logout, uploadResource, approveResource, rejectResource, buyResource
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
