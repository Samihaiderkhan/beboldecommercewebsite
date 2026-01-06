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
    orderBy 
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Get all products from Firestore
export const getAllProducts = async () => {
    try {
        const productsCol = collection(db, 'products');
        const productSnapshot = await getDocs(productsCol);
        const products = productSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

// Get single product by ID
export const getProduct = async (id) => {
    try {
        const productDoc = await getDoc(doc(db, 'products', id));
        if (productDoc.exists()) {
            return { id: productDoc.id, ...productDoc.data() };
        }
        return null;
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
};

// Add new product (admin only)
export const addProduct = async (productData) => {
    try {
        const newProduct = {
            ...productData,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        const docRef = await addDoc(collection(db, 'products'), newProduct);
        return { id: docRef.id, ...newProduct };
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

// Update product (admin only)
export const updateProduct = async (id, updates) => {
    try {
        const productRef = doc(db, 'products', id);
        await updateDoc(productRef, {
            ...updates,
            updatedAt: serverTimestamp()
        });
        return { id, ...updates };
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

// Delete product (admin only)
export const deleteProduct = async (id) => {
    try {
        await deleteDoc(doc(db, 'products', id));
        return { success: true };
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};

// Migrate existing products to Firestore (run once)
export const migrateProductsToFirestore = async (products) => {
    try {
        const promises = products.map(product => 
            addDoc(collection(db, 'products'), {
                ...product,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            })
        );
        await Promise.all(promises);
        console.log('Products migrated successfully!');
    } catch (error) {
        console.error('Error migrating products:', error);
        throw error;
    }
};

// Real-time listener for all products
export const subscribeToProducts = (callback) => {
    try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const products = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            callback(products);
        }, (error) => {
            console.error('Error in products subscription:', error);
            callback([]); // Return empty array on error
        });
        return unsubscribe;
    } catch (error) {
        console.error('Error setting up products subscription:', error);
        return () => {}; // Return empty function if setup fails
    }
};

// Real-time listener for single product
export const subscribeToProduct = (id, callback) => {
    try {
        const unsubscribe = onSnapshot(doc(db, 'products', id), (snapshot) => {
            if (snapshot.exists()) {
                callback({ id: snapshot.id, ...snapshot.data() });
            } else {
                callback(null);
            }
        }, (error) => {
            console.error('Error in product subscription:', error);
            callback(null);
        });
        return unsubscribe;
    } catch (error) {
        console.error('Error setting up product subscription:', error);
        return () => {};
    }
};

// Real-time listener for product statistics
export const subscribeToProductStats = (callback) => {
    try {
        const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
            const stats = {
                totalProducts: snapshot.size,
                categories: {}
            };
            
            snapshot.docs.forEach(doc => {
                const product = doc.data();
                const category = product.category || 'Uncategorized';
                stats.categories[category] = (stats.categories[category] || 0) + 1;
            });
            
            callback(stats);
        }, (error) => {
            console.error('Error in stats subscription:', error);
            callback({ totalProducts: 0, categories: {} });
        });
        return unsubscribe;
    } catch (error) {
        console.error('Error setting up stats subscription:', error);
        return () => {};
    }
};
