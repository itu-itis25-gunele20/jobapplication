/**
 * Years of Experience Validation
 * 
 * Rules:
 * - Years of experience cannot be negative
 * - Years of experience cannot be greater than (applicant's age - 10)
 */

function validateExperience(experience, dateOfBirth) {
    // Check if experience is provided
    if (experience === '' || experience === null || experience === undefined) {
        return false;
    }
    
    // Convert to number
    const yearsOfExperience = parseFloat(experience);
    
    // Check if it's a valid number
    if (isNaN(yearsOfExperience)) {
        return false;
    }
    
    // Check if experience is not negative
    if (yearsOfExperience < 0) {
        return false;
    }
    
    // Calculate age from date of birth
    // Using the getAgeFromDOB function from DOB_validation.js
    const age = getAgeFromDOB(dateOfBirth);
    
    // Check if experience is not greater than (age - 10)
    // This ensures that the applicant was at least 10 years old when they started working
    const maxExperience = age - 10;
    
    if (yearsOfExperience > maxExperience) {
        return false;
    }
    
    return true;
}

