import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile as firebaseUpdateProfile,
    onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { isAdminEmail } from '../config/adminEmails';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Listen for auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // Fetch user data from Firestore
                const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
                if (userDoc.exists()) {
                    setUser({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        displayName: firebaseUser.displayName,
                        photoURL: firebaseUser.photoURL,
                        ...userDoc.data()
                    });
                } else {
                    // If user doc doesn't exist, create basic user object
                    setUser({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        displayName: firebaseUser.displayName,
                        photoURL: firebaseUser.photoURL,
                        addresses: [],
                        orders: [],
                        isAdmin: false
                    });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    // Sign up function with Firebase
    const signUp = async (email, password, displayName) => {
        setLoading(true);
        try {
            // Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Update display name
            await firebaseUpdateProfile(userCredential.user, { displayName });

            // Check if email is admin
            const isAdmin = isAdminEmail(email);

            // Create user document in Firestore
            await setDoc(doc(db, 'users', userCredential.user.uid), {
                displayName,
                email,
                phone: '',
                addresses: [],
                orders: [],
                isAdmin, // Set admin status
                createdAt: new Date().toISOString()
            });

            const newUser = {
                uid: userCredential.user.uid,
                email,
                displayName,
                phone: '',
                photoURL: null,
                addresses: [],
                orders: [],
                isAdmin,
                createdAt: new Date().toISOString()
            };

            setUser(newUser);
            setLoading(false);
            return { success: true, user: newUser };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    // Login function with Firebase
    const login = async (email, password) => {
        setLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);

            // Fetch user data from Firestore
            const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));

            const userData = {
                uid: userCredential.user.uid,
                email: userCredential.user.email,
                displayName: userCredential.user.displayName,
                photoURL: userCredential.user.photoURL,
                ...(userDoc.exists() ? userDoc.data() : { addresses: [], orders: [], isAdmin: false })
            };

            setUser(userData);
            setLoading(false);
            return { success: true, user: userData };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    // Logout function with Firebase
    const logout = async () => {
        setLoading(true);
        try {
            await signOut(auth);
            setUser(null);
            setLoading(false);
            return { success: true };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    // Update user profile in Firestore
    const updateProfile = async (updates) => {
        if (!user) return { success: false, error: 'No user logged in' };

        setLoading(true);
        try {
            // Update Firestore document
            await updateDoc(doc(db, 'users', user.uid), updates);

            // Update local state
            const updatedUser = { ...user, ...updates };
            setUser(updatedUser);
            setLoading(false);
            return { success: true, user: updatedUser };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    // Add address
    const addAddress = async (address) => {
        const newAddress = {
            id: `addr-${Date.now()}`,
            ...address,
            isDefault: user.addresses.length === 0 // First address is default
        };

        const updatedAddresses = [...user.addresses, newAddress];
        return await updateProfile({ addresses: updatedAddresses });
    };

    // Update address
    const updateAddress = async (addressId, updates) => {
        const updatedAddresses = user.addresses.map(addr =>
            addr.id === addressId ? { ...addr, ...updates } : addr
        );
        return await updateProfile({ addresses: updatedAddresses });
    };

    // Delete address
    const deleteAddress = async (addressId) => {
        const updatedAddresses = user.addresses.filter(addr => addr.id !== addressId);
        return await updateProfile({ addresses: updatedAddresses });
    };

    // Set default address
    const setDefaultAddress = async (addressId) => {
        const updatedAddresses = user.addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === addressId
        }));
        return await updateProfile({ addresses: updatedAddresses });
    };

    // Add order
    const addOrder = async (orderData) => {
        const newOrder = {
            id: `order-${Date.now()}`,
            date: new Date().toISOString(),
            status: 'processing',
            ...orderData
        };

        const updatedOrders = [newOrder, ...(user.orders || [])];
        return await updateProfile({ orders: updatedOrders });
    };

    const value = {
        user,
        loading,
        signUp,
        login,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        addOrder,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
