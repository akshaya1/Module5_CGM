class MathHelper {
    // Static method
    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }
}

// Calling static methods (NO object needed)
console.log("Addition:", MathHelper.add(5, 10));
console.log("Multiplication:", MathHelper.multiply(4, 3));
