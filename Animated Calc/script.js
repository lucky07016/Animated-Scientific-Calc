class AnimatedScientificCalculator {
    constructor() {
        this.display = document.getElementById('display');
        this.history = document.getElementById('history');
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.memory = 0;
        this.isNewNumber = true;
        this.isCalculating = false;
        
        this.initializeEventListeners();
        this.updateDisplay();
    }

    initializeEventListeners() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.handleButtonClick(action, e.target);
            });
            
            // Add keyboard support
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    button.click();
                }
            });
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
            this.addKeyboardZoomEffect(e);
        });
    }

    handleKeyboardInput(e) {
        const key = e.key;
        
        if (key >= '0' && key <= '9') {
            this.inputNumber(key);
        } else if (key === '.') {
            this.inputDecimal();
        } else if (['+', '-', '*', '/'].includes(key)) {
            this.inputOperator(key);
        } else if (key === 'Enter' || key === '=') {
            this.calculate();
        } else if (key === 'Escape' || key === 'c') {
            this.clear();
        } else if (key === 'Backspace') {
            this.backspace();
        } else if (key === '(') {
            this.inputOperator('(');
        } else if (key === ')') {
            this.inputOperator(')');
        }
    }

    handleButtonClick(action, button) {
        // Add button press animation
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 150);

        // Add zoom and blur effect
        this.addZoomEffect(button);

        switch (action) {
            // Numbers
            case '0':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
                this.inputNumber(action);
                break;
            
            // Operators
            case 'add':
                this.inputOperator('+');
                break;
            case 'subtract':
                this.inputOperator('-');
                break;
            case 'multiply':
                this.inputOperator('*');
                break;
            case 'divide':
                this.inputOperator('/');
                break;
            case 'equals':
                this.calculate();
                break;
            
            // Clear functions
            case 'clear':
                this.clear();
                break;
            case 'clearAll':
                this.clearAll();
                break;
            case 'backspace':
                this.backspace();
                break;
            
            // Decimal
            case 'decimal':
                this.inputDecimal();
                break;
            
            // Scientific functions
            case 'sin':
                this.scientificFunction('sin');
                break;
            case 'cos':
                this.scientificFunction('cos');
                break;
            case 'tan':
                this.scientificFunction('tan');
                break;
            case 'asin':
                this.scientificFunction('asin');
                break;
            case 'acos':
                this.scientificFunction('acos');
                break;
            case 'atan':
                this.scientificFunction('atan');
                break;
            case 'log':
                this.scientificFunction('log');
                break;
            case 'ln':
                this.scientificFunction('ln');
                break;
            case 'sqrt':
                this.scientificFunction('sqrt');
                break;
            case 'pow':
                this.inputOperator('^');
                break;
            case 'pow10':
                this.scientificFunction('pow10');
                break;
            case 'root':
                this.scientificFunction('root');
                break;
            case 'factorial':
                this.scientificFunction('factorial');
                break;
            case 'exp':
                this.scientificFunction('exp');
                break;
            case 'pi':
                this.inputConstant('π');
                break;
            case 'e':
                this.inputConstant('e');
                break;
            case 'negate':
                this.negate();
                break;
            case 'percent':
                this.percent();
                break;
            case 'random':
                this.random();
                break;
            
            // Memory functions
            case 'mc':
                this.memoryClear();
                break;
            case 'mr':
                this.memoryRecall();
                break;
            case 'ms':
                this.memoryStore();
                break;
            case 'm+':
                this.memoryAdd();
                break;
            
            // Parentheses
            case '(':
            case ')':
                this.inputOperator(action);
                break;
            
            // Mode function
            case 'mode':
                this.showModeMenu();
                break;
        }
    }

    inputNumber(num) {
        if (this.isNewNumber) {
            this.currentInput = num;
            this.isNewNumber = false;
        } else {
            this.currentInput += num;
        }
        this.updateDisplay();
    }

    inputDecimal() {
        if (this.isNewNumber) {
            this.currentInput = '0.';
            this.isNewNumber = false;
        } else if (!this.currentInput.includes('.')) {
            this.currentInput += '.';
        }
        this.updateDisplay();
    }

    inputOperator(op) {
        if (op === '(' || op === ')') {
            this.currentInput += op;
            this.isNewNumber = false;
        } else {
            this.previousInput = this.currentInput;
            this.operator = op;
            this.isNewNumber = true;
        }
        this.updateDisplay();
    }

    inputConstant(constant) {
        let value;
        switch (constant) {
            case 'π':
                value = Math.PI;
                break;
            case 'e':
                value = Math.E;
                break;
        }
        
        if (this.isNewNumber) {
            this.currentInput = value.toString();
            this.isNewNumber = false;
        } else {
            this.currentInput += value.toString();
        }
        this.updateDisplay();
    }

    async scientificFunction(func) {
        if (this.isCalculating) return;
        
        this.isCalculating = true;
        const button = document.querySelector(`[data-action="${func}"]`);
        if (button) {
            button.classList.add('calculating');
        }
        
        // Add loading animation to display
        this.display.classList.add('loading');
        
        // Simulate calculation delay for animation
        await new Promise(resolve => setTimeout(resolve, 300));
        
        let result;
        const value = parseFloat(this.currentInput);
        
        try {
            switch (func) {
                case 'sin':
                    result = Math.sin(value);
                    break;
                case 'cos':
                    result = Math.cos(value);
                    break;
                case 'tan':
                    result = Math.tan(value);
                    break;
                case 'asin':
                    result = Math.asin(value);
                    break;
                case 'acos':
                    result = Math.acos(value);
                    break;
                case 'atan':
                    result = Math.atan(value);
                    break;
                case 'log':
                    result = Math.log10(value);
                    break;
                case 'ln':
                    result = Math.log(value);
                    break;
                case 'sqrt':
                    result = Math.sqrt(value);
                    break;
                case 'pow10':
                    result = Math.pow(10, value);
                    break;
                case 'root':
                    // For y√x, we'll use the current input as y and previous as x
                    const y = parseFloat(this.previousInput) || 2;
                    result = Math.pow(value, 1/y);
                    break;
                case 'factorial':
                    result = this.factorial(value);
                    break;
                case 'exp':
                    result = Math.exp(value);
                    break;
            }
            
            if (isNaN(result) || !isFinite(result)) {
                this.showError('Invalid operation');
            } else {
                this.currentInput = this.formatResult(result);
                this.isNewNumber = true;
                this.addToHistory(`${func}(${value}) = ${this.currentInput}`);
            }
        } catch (error) {
            this.showError('Error');
        }
        
        this.isCalculating = false;
        this.display.classList.remove('loading');
        if (button) {
            button.classList.remove('calculating');
        }
        this.updateDisplay();
        this.animateResult();
    }

    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    calculate() {
        if (!this.previousInput || !this.operator || this.isCalculating) return;
        
        this.isCalculating = true;
        this.display.classList.add('calculating');
        
        setTimeout(() => {
            try {
                const prev = parseFloat(this.previousInput);
                const current = parseFloat(this.currentInput);
                let result;
                
                switch (this.operator) {
                    case '+':
                        result = prev + current;
                        break;
                    case '-':
                        result = prev - current;
                        break;
                    case '*':
                        result = prev * current;
                        break;
                    case '/':
                        result = current !== 0 ? prev / current : NaN;
                        break;
                    case '^':
                        result = Math.pow(prev, current);
                        break;
                    case '%':
                        result = prev % current;
                        break;
                }
                
                if (isNaN(result) || !isFinite(result)) {
                    this.showError('Invalid operation');
                } else {
                    this.addToHistory(`${this.previousInput} ${this.operator} ${this.currentInput} = ${this.formatResult(result)}`);
                    this.currentInput = this.formatResult(result);
                    this.isNewNumber = true;
                    this.operator = '';
                    this.previousInput = '';
                }
            } catch (error) {
                this.showError('Error');
            }
            
            this.isCalculating = false;
            this.display.classList.remove('calculating');
            this.updateDisplay();
            this.animateResult();
        }, 200);
    }

    negate() {
        if (this.currentInput !== '0' && this.currentInput !== '') {
            this.currentInput = this.currentInput.startsWith('-') 
                ? this.currentInput.substring(1) 
                : '-' + this.currentInput;
            this.updateDisplay();
        }
    }

    percent() {
        const value = parseFloat(this.currentInput);
        this.currentInput = (value / 100).toString();
        this.isNewNumber = true;
        this.updateDisplay();
        this.animateResult();
    }

    random() {
        const randomValue = Math.random();
        this.currentInput = randomValue.toString();
        this.isNewNumber = true;
        this.updateDisplay();
        this.animateResult();
    }

    // Memory functions
    memoryClear() {
        this.memory = 0;
        this.showMemoryStatus('Memory cleared');
    }

    memoryRecall() {
        this.currentInput = this.memory.toString();
        this.isNewNumber = true;
        this.updateDisplay();
        this.animateResult();
    }

    memoryStore() {
        this.memory = parseFloat(this.currentInput);
        this.showMemoryStatus('Stored to memory');
    }

    memoryAdd() {
        this.memory += parseFloat(this.currentInput);
        this.showMemoryStatus('Added to memory');
    }

    showMemoryStatus(message) {
        const status = document.createElement('div');
        status.textContent = message;
        status.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            font-size: 14px;
            z-index: 1000;
            animation: fadeInOut 2s ease;
        `;
        
        document.body.appendChild(status);
        setTimeout(() => {
            status.remove();
        }, 2000);
    }

    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
            this.isNewNumber = true;
        }
        this.updateDisplay();
    }

    clear() {
        this.currentInput = '0';
        this.isNewNumber = true;
        this.updateDisplay();
    }

    clearAll() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.isNewNumber = true;
        this.updateDisplay();
        this.history.textContent = '';
    }

    showError(message) {
        this.currentInput = message;
        this.display.style.color = '#ff6b6b';
        this.updateDisplay();
        
        setTimeout(() => {
            this.display.style.color = '#ffffff';
            this.clear();
        }, 2000);
    }

    formatResult(num) {
        if (num === Math.floor(num)) {
            return num.toString();
        } else {
            return parseFloat(num.toPrecision(10)).toString();
        }
    }

    addToHistory(entry) {
        this.history.textContent = entry;
    }

    updateDisplay() {
        this.display.textContent = this.currentInput;
    }

    animateResult() {
        this.display.classList.add('result');
        setTimeout(() => {
            this.display.classList.remove('result');
        }, 600);
    }

    showModeMenu() {
        this.showMemoryStatus('Scientific Mode Active');
    }

    addZoomEffect(button) {
        // Remove any existing zoom effects
        button.classList.remove('zoom-effect', 'zoom-glow');
        
        // Add the appropriate zoom effect based on button type
        if (button.classList.contains('operator') || button.classList.contains('equals')) {
            button.classList.add('zoom-glow');
            // Remove the effect after animation completes
            setTimeout(() => {
                button.classList.remove('zoom-glow');
            }, 500);
        } else if (button.classList.contains('scientific')) {
            button.classList.add('zoom-effect');
            // Remove the effect after animation completes (longer for scientific functions)
            setTimeout(() => {
                button.classList.remove('zoom-effect');
            }, 600);
        } else {
            button.classList.add('zoom-effect');
            // Remove the effect after animation completes
            setTimeout(() => {
                button.classList.remove('zoom-effect');
            }, 400);
        }
    }

    addKeyboardZoomEffect(e) {
        const key = e.key;
        let button = null;
        
        // Map keyboard keys to buttons
        if (key >= '0' && key <= '9') {
            button = document.querySelector(`[data-action="${key}"]`);
        } else if (key === '.') {
            button = document.querySelector('[data-action="decimal"]');
        } else if (key === '+') {
            button = document.querySelector('[data-action="add"]');
        } else if (key === '-') {
            button = document.querySelector('[data-action="subtract"]');
        } else if (key === '*') {
            button = document.querySelector('[data-action="multiply"]');
        } else if (key === '/') {
            button = document.querySelector('[data-action="divide"]');
        } else if (key === 'Enter' || key === '=') {
            button = document.querySelector('[data-action="equals"]');
        } else if (key === 'Escape' || key === 'c') {
            button = document.querySelector('[data-action="clear"]');
        } else if (key === 'Backspace') {
            button = document.querySelector('[data-action="backspace"]');
        } else if (key === '(') {
            button = document.querySelector('[data-action="("]');
        } else if (key === ')') {
            button = document.querySelector('[data-action=")"]');
        }
        
        if (button) {
            this.addZoomEffect(button);
        }
    }
}

// Add CSS for memory status animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateY(-20px);
        }
        20%, 80% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Matrix-style falling numbers background
class MatrixBackground {
    constructor() {
        this.matrixBg = document.getElementById('matrixBg');
        this.columns = [];
        this.characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        this.init();
    }

    init() {
        this.createColumns();
        this.startAnimation();
    }

    createColumns() {
        const columnCount = Math.floor(window.innerWidth / 20);
        
        for (let i = 0; i < columnCount; i++) {
            const column = document.createElement('div');
            column.className = 'matrix-column';
            column.style.left = (i * 20) + 'px';
            
            // Random animation duration between 3-8 seconds
            const duration = Math.random() * 5 + 3;
            column.style.animationDuration = duration + 's';
            
            // Random delay
            column.style.animationDelay = Math.random() * 2 + 's';
            
            // Add glitch effect to some columns
            if (Math.random() < 0.3) {
                column.classList.add('glitch');
            }
            
            this.matrixBg.appendChild(column);
            this.columns.push(column);
        }
    }

    startAnimation() {
        setInterval(() => {
            this.updateColumns();
        }, 100);
    }

    updateColumns() {
        this.columns.forEach(column => {
            if (Math.random() < 0.05) { // 5% chance to update each column
                const newChar = this.characters[Math.floor(Math.random() * this.characters.length)];
                column.textContent = newChar;
                
                // Occasionally change opacity for flicker effect
                if (Math.random() < 0.1) {
                    column.style.opacity = Math.random() * 0.8 + 0.2;
                }
                
                // Occasionally change color intensity
                if (Math.random() < 0.05) {
                    const intensity = Math.random() * 0.5 + 0.5;
                    column.style.textShadow = `0 0 ${intensity * 10}px #00ff00`;
                }
            }
        });
    }

    // Handle window resize
    handleResize() {
        // Clear existing columns
        this.matrixBg.innerHTML = '';
        this.columns = [];
        
        // Recreate columns with new width
        this.createColumns();
    }
}

// Initialize the calculator and matrix background when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const matrixBg = new MatrixBackground();
    new AnimatedScientificCalculator();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        matrixBg.handleResize();
    });
});
