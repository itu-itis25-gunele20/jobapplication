/**
 * TCKN (Turkish Citizen ID Number) Validation
 * 
 * Rules:
 * - Must be exactly 11 digits
 * - First digit cannot be 0
 * - 10th digit = ((sum of odd positions 1,3,5,7,9) * 7 - (sum of even positions 2,4,6,8)) mod 10
 * - 11th digit = (sum of first 10 digits) mod 10
 */

function validateTCKN(tckn) {
    // Remove any whitespace
    tckn = tckn.toString().trim();
    
    // Check if it's exactly 11 digits
    if (tckn.length !== 11) {
        return false;
    }
    
    // Check if all characters are digits
    if (!/^\d{11}$/.test(tckn)) {
        return false;
    }
    
    // First digit cannot be 0
    if (tckn[0] === '0') {
        return false;
    }
    
    // Convert to array of numbers
    const digits = tckn.split('').map(Number);
    
    // Calculate sum of odd positions (1st, 3rd, 5th, 7th, 9th - index 0, 2, 4, 6, 8)
    const oddSum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8];
    
    // Calculate sum of even positions (2nd, 4th, 6th, 8th - index 1, 3, 5, 7)
    const evenSum = digits[1] + digits[3] + digits[5] + digits[7];
    
    // Calculate 10th digit
    let tenthDigit = (oddSum * 7 - evenSum) % 10;
    if (tenthDigit < 0) {
        tenthDigit += 10;
    }
    
    // Check 10th digit
    if (digits[9] !== tenthDigit) {
        return false;
    }
    
    // Calculate 11th digit (sum of first 10 digits mod 10)
    const sumFirst10 = digits.slice(0, 10).reduce((sum, digit) => sum + digit, 0);
    const eleventhDigit = sumFirst10 % 10;
    
    // Check 11th digit
    if (digits[10] !== eleventhDigit) {
        return false;
    }
    
    return true;
}

