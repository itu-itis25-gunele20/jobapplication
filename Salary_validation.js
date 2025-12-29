/**
 * Salary Amount Validation
 * 
 * Rules:
 * - Salary cannot be a negative number
 */

function validateSalary(salary) {
    // Check if salary is provided
    if (salary === '' || salary === null || salary === undefined) {
        return false;
    }
    
    // Convert to number
    const salaryAmount = parseFloat(salary);
    
    // Check if it's a valid number
    if (isNaN(salaryAmount)) {
        return false;
    }
    
    // Check if salary is not negative
    if (salaryAmount < 0) {
        return false;
    }
    
    return true;
}

