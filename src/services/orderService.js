import { 
    collection, 
    doc, 
    getDocs, 
    getDoc, 
    addDoc, 
    updateDoc, 
    deleteDoc,
    serverTimestamp,
    onSnapshot,
    query,
    orderBy,
    where
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Get all orders from Firestore
export const getAllOrders = async () => {
    try {
        const ordersCol = collection(db, 'orders');
        const q = query(ordersCol, orderBy('createdAt', 'desc'));
        const orderSnapshot = await getDocs(q);
        const orders = orderSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        return orders;
    } catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
};

// Get single order by ID
export const getOrder = async (id) => {
    try {
        const orderDoc = await getDoc(doc(db, 'orders', id));
        if (orderDoc.exists()) {
            return { id: orderDoc.id, ...orderDoc.data() };
        }
        return null;
    } catch (error) {
        console.error('Error fetching order:', error);
        throw error;
    }
};

// Create new order
export const createOrder = async (orderData) => {
    try {
        const newOrder = {
            ...orderData,
            status: orderData.status || 'pending',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        const docRef = await addDoc(collection(db, 'orders'), newOrder);
        return { id: docRef.id, ...newOrder };
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Update order status (admin only)
export const updateOrderStatus = async (id, status) => {
    try {
        const orderRef = doc(db, 'orders', id);
        await updateDoc(orderRef, {
            status,
            updatedAt: serverTimestamp()
        });
        return { id, status };
    } catch (error) {
        console.error('Error updating order status:', error);
        throw error;
    }
};

// Delete order (admin only)
export const deleteOrder = async (id) => {
    try {
        await deleteDoc(doc(db, 'orders', id));
        return { success: true };
    } catch (error) {
        console.error('Error deleting order:', error);
        throw error;
    }
};

// Real-time listener for all orders
export const subscribeToOrders = (callback) => {
    try {
        const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const orders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            callback(orders);
        }, (error) => {
            console.error('Error in orders subscription:', error);
            callback([]);
        });
        return unsubscribe;
    } catch (error) {
        console.error('Error setting up orders subscription:', error);
        return () => {};
    }
};

// Real-time listener for order statistics
export const subscribeToOrderStats = (callback) => {
    try {
        const unsubscribe = onSnapshot(collection(db, 'orders'), (snapshot) => {
            const stats = {
                totalOrders: snapshot.size,
                pendingOrders: 0,
                completedOrders: 0,
                totalRevenue: 0,
                statusBreakdown: {}
            };
            
            snapshot.docs.forEach(doc => {
                const order = doc.data();
                const status = order.status || 'pending';
                
                // Count by status
                stats.statusBreakdown[status] = (stats.statusBreakdown[status] || 0) + 1;
                
                if (status === 'pending') stats.pendingOrders++;
                if (status === 'completed') stats.completedOrders++;
                
                // Calculate total revenue
                if (order.total) {
                    stats.totalRevenue += order.total;
                }
            });
            
            callback(stats);
        }, (error) => {
            console.error('Error in order stats subscription:', error);
            callback({ 
                totalOrders: 0, 
                pendingOrders: 0, 
                completedOrders: 0, 
                totalRevenue: 0,
                statusBreakdown: {} 
            });
        });
        return unsubscribe;
    } catch (error) {
        console.error('Error setting up order stats subscription:', error);
        return () => {};
    }
};
