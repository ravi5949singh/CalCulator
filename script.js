const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentExpression = ''; // Stores the expression being built

// Helper function to safely evaluate expressions
function safeEval(expression) {
    // 1. Replace scientific function symbols with actual Math object methods
    // x^y -> Math.pow(x,y)
    expression = expression.replace(/(\d+(\.\d+)?)\^(\d+(\.\d+)?)/g, 'Math.pow($1,$3)');
    
    // 2. Replace scientific function names (sin, cos, log, etc.)
    expression = expression.replace(/sin\(([^)]+)\)/g, (match, p1) => `Math.sin((${p1}) * Math.PI / 180)`); // sin, cos, tan assume degrees
    expression = expression.replace(/cos\(([^)]+)\)/g, (match, p1) => `Math.cos((${p1}) * Math.PI / 180)`);
    expression = expression.replace(/tan\(([^)]+)\)/g, (match, p1) => `Math.tan((${p1}) * Math.PI / 180)`);
    expression = expression.replace(/sqrt\(([^)]+)\)/g, (match, p1) => `Math.sqrt(${p1})`);
    expression = expression.replace(/log\(([^)]+)\)/g, (match, p1) => `Math.log10(${p1})`); // Base 10 Log
    
    try {
        // Use a function constructor to evaluate the expression safely
        // 'use strict' helps prevent leakage to global scope.
        const result = new Function('return ' + expression)();
        return result;
    } catch (error) {
        console.error("Calculation Error:", error);
        return 'Error';
    }
}

// Function to update the display
function updateDisplay(value) {
    if (value === 'Error') {
        display.value = value;
    } else {
        // Round very long results to keep the display clean
        const result = (typeof value === 'number' && value.toString().length > 15) ? parseFloat(value.toFixed(10)) : value;
        display.value = result;
    }
}

// Event listener for all buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        const functionName = button.dataset.fn;

        // --- 1. Scientific Functions (fn-btn) ---
        if (functionName) {
            // Check if a scientific function button was pressed
            switch (functionName) {
                case 'sqrt':
                    currentExpression += 'sqrt(';
                    break;
                case 'pow':
                    currentExpression += '^';
                    break;
                case 'log':
                    currentExpression += 'log(';
                    break;
                case 'sin':
                    currentExpression += 'sin(';
                    break;
                case 'cos':
                    currentExpression += 'cos(';
                    break;
                case 'tan':
                    currentExpression += 'tan(';
                    break;
            }
            // Update display to show the function call for user feedback
            display.value = currentExpression;
            return; // Exit to avoid processing as a standard value
        }

        // --- 2. Clear Button (C) ---
        if (value === 'C') {
            currentExpression = '';
            updateDisplay('0');
        } 
        
        // --- 3. Equal Button (=) ---
        else if (value === '=') {
            if (currentExpression) {
                const result = safeEval(currentExpression);
                updateDisplay(result);
                // Set the result as the new expression for chaining calculations
                currentExpression = (result !== 'Error' && result !== Infinity) ? result.toString() : '';
            }
        } 
        
        // --- 4. Standard Input (Numbers and Operators) ---
        else {
            if (currentExpression === 'Error' || display.value === '0') {
                 // If there's an error or just "0", clear it before adding new input
                currentExpression = (value === '.') ? '0.' : value;
            } else {
                currentExpression += value;
            }

            // Simple update for the user's input expression
            display.value = currentExpression;
        }
    });
});

// Initialize the display on load
updateDisplay('0');