/**
 * Full Name Validation
 * 
 * Rules:
 * - Minimum 6 characters are required
 * - The full name should not contain any digits
 */

function validateFullName(fullName) {
    // Remove leading and trailing whitespace
    fullName = fullName.toString().trim();
    
    // Check if the name has at least 6 characters
    if (fullName.length < 6) {
        return false;
    }
    
    // Check if the name contains any digits
    if (/\d/.test(fullName)) {
        return false;
    }
    
    return true;
}

