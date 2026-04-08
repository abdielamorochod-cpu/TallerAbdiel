const display = document.getElementById('display');

// Función de flecha para añadir números
const appendNum = (num) => {
    if (display.value === '0' || display.value === 'Error') {
        display.value = num;
    } else {
        display.value += num;
    }
};

const appendOp = (op) => {
    // Evita poner dos operadores seguidos
    const lastChar = display.value.slice(-1);
    const ops = ['+', '-', '*', '/'];
    if (!ops.includes(lastChar)) {
        display.value += op;
    }
};

const clearDisplay = () => display.value = '';

const deleteLast = () => {
    display.value = display.value.slice(0, -1);
};

const calculate = () => {
    try {
        const result = eval(display.value);
        display.value = Number.isInteger(result) ? result : result.toFixed(2);
    } catch (e) {
        display.value = 'Error';
    }
};