/**
 * Date of Birth Validation
 * 
 * Rules:
 * - Applicant's age must be greater than 17 and less than 36 (17 < age < 36)
 * - This means the applicant must be at least 18 and at most 35 years old
 */

function validateDOB(dateOfBirth) {
    // Check if date is provided
    if (!dateOfBirth) {
        return false;
    }
    
    // Parse the date
    const birthDate = new Date(dateOfBirth);
    
    // Check if date is valid
    if (isNaN(birthDate.getTime())) {
        return false;
    }
    
    // Calculate age
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    // Adjust age if birthday hasn't occurred this year yet
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    // Check if age is greater than 17 and less than 36 (17 < age < 36)
    if (age > 17 && age < 36) {
        return true;
    }
    
    return false;
}

/**
 * Helper function to calculate age from date of birth
 * This function is also used by Experience validation
 */
function getAgeFromDOB(dateOfBirth) {
    if (!dateOfBirth) {
        return 0;
    }
    
    const birthDate = new Date(dateOfBirth);
    
    if (isNaN(birthDate.getTime())) {
        return 0;
    }
    
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age;
}

