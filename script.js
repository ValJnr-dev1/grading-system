let pyodide = null;
let isInitialized = false;

// Initialize Pyodide
async function initializePyodide() {
    try {
        pyodide = await loadPyodide();
        
        // Load Python file
        const pythonCode = await fetch('grade.py')
            .then(response => response.text());
        
        await pyodide.runPython(pythonCode);
        isInitialized = true;
        
        // Hide loading indicator and show form
        document.getElementById('loadingIndicator').classList.add('hidden');
        document.getElementById('calculatorForm').classList.remove('hidden');
    } catch (error) {
        console.error('Failed to initialize Pyodide:', error);
        showError('Failed to initialize Python engine. Please refresh the page.');
    }
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    errorText.textContent = message;
    errorDiv.classList.remove('hidden');
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorDiv.classList.add('hidden');
    }, 5000);
}

// Hide error message
function hideError() {
    document.getElementById('errorMessage').classList.add('hidden');
}

// Show result with animation
function showResult(grade, message, score) {
    const resultCard = document.getElementById('resultCard');
    const gradeLetter = document.getElementById('gradeLetter');
    const gradeMessage = document.getElementById('gradeMessage');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const resultContainer = resultCard.querySelector('div');
    
    // Set content
    gradeLetter.textContent = grade;
    gradeMessage.textContent = message;
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Remove existing grade classes
    resultContainer.className = 'rounded-xl p-4 sm:p-6 border-2 text-center';
    
    // Add appropriate grade class
    switch(grade) {
        case 'A':
            resultContainer.classList.add('grade-a');
            break;
        case 'B':
            resultContainer.classList.add('grade-b');
            break;
        case 'C':
            resultContainer.classList.add('grade-c');
            break;
        case 'D':
            resultContainer.classList.add('grade-d');
            break;
        case 'F':
            resultContainer.classList.add('grade-f');
            break;
    }
    
    // Show result with animation
    resultCard.classList.remove('hidden');
    resultCard.classList.add('animate-slide-in');
}

// Check grade function
async function checkGrade() {
    if (!isInitialized) {
        showError('Python engine not yet initialized. Please wait...');
        return;
    }

    const scoreInput = document.getElementById('scoreInput');
    const score = parseFloat(scoreInput.value);
    
    // Validate input
    hideError();
    
    if (scoreInput.value === '') {
        showError('Please enter a score');
        return;
    }
    
    if (isNaN(score)) {
        showError('Please enter a valid number');
        return;
    }
    
    if (score < 0 || score > 100) {
        showError('Score must be between 0 and 100');
        return;
    }
    
    try {
        // Run Python function
        const result = await pyodide.runPython(`
            result = calculate_grade(${score})
            result
        `);
        
        // Parse result (Pyodide returns a Python tuple as a list)
        const grade = result.get(0);
        const message = result.get(1);
        
        // Show result
        showResult(grade, message, score);
        
    } catch (error) {
        console.error('Error calculating grade:', error);
        showError('An error occurred while calculating your grade');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Pyodide
    initializePyodide();
    
    // Check grade button
    document.getElementById('checkGradeBtn').addEventListener('click', checkGrade);
    
    // Enter key in input field
    document.getElementById('scoreInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkGrade();
        }
    });
    
    // Clear error when user starts typing
    document.getElementById('scoreInput').addEventListener('input', () => {
        hideError();
        document.getElementById('resultCard').classList.add('hidden');
    });
});
