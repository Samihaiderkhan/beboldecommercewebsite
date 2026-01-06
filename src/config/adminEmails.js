// List of admin email addresses
// Add your email here to get admin access
export const adminEmails = [
    'sami@gmail.com',
    // Add more admin emails below
];

export const isAdminEmail = (email) => {
    return adminEmails.includes(email.toLowerCase());
};
