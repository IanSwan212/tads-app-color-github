// Obtener referencias a los elementos
const redSlider = document.getElementById('redSlider');
const greenSlider = document.getElementById('greenSlider');
const blueSlider = document.getElementById('blueSlider');

const redInput = document.getElementById('redInput');
const greenInput = document.getElementById('greenInput');
const blueInput = document.getElementById('blueInput');

const colorBox = document.getElementById('colorBox');
const hexValue = document.getElementById('hexValue');
const rgbValue = document.getElementById('rgbValue');

const btnReset = document.getElementById('btnReset');

// Función para convertir un número a hexadecimal
function toHex(num) {
    const hex = num.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
}

// Función para validar y limitar el valor entre 0 y 255
function validarValor(valor) {
    let num = parseInt(valor);
    if (isNaN(num)) return 0;
    if (num < 0) return 0;
    if (num > 255) return 255;
    return num;
}

// Función para actualizar el color
function actualizarColor() {
    // Obtener los valores actuales y validarlos
    const rojo = validarValor(redSlider.value);
    const verde = validarValor(greenSlider.value);
    const azul = validarValor(blueSlider.value);
    
    // Crear el color RGB
    const rgb = `rgb(${rojo}, ${verde}, ${azul})`;
    
    // Crear el código hexadecimal
    const hex = '#' + toHex(rojo) + toHex(verde) + toHex(azul);
    
    // Actualizar el recuadro de color
    colorBox.style.backgroundColor = rgb;
    
    // Actualizar los valores mostrados
    hexValue.textContent = hex.toUpperCase();
    rgbValue.textContent = rgb;
}

// Función para sincronizar slider con input
function sincronizarSliderConInput(slider, input) {
    const valor = validarValor(input.value);
    input.value = valor;
    slider.value = valor;
    actualizarColor();
}

// Función para sincronizar input con slider
function sincronizarInputConSlider(input, slider) {
    input.value = slider.value;
    actualizarColor();
}

// Función para reiniciar los valores
function reiniciar() {
    redSlider.value = 0;
    greenSlider.value = 0;
    blueSlider.value = 0;
    redInput.value = 0;
    greenInput.value = 0;
    blueInput.value = 0;
    actualizarColor();
}

// Eventos para los SLIDERS (actualizan los inputs)
redSlider.addEventListener('input', function() {
    sincronizarInputConSlider(redInput, redSlider);
});

greenSlider.addEventListener('input', function() {
    sincronizarInputConSlider(greenInput, greenSlider);
});

blueSlider.addEventListener('input', function() {
    sincronizarInputConSlider(blueInput, blueSlider);
});

// Eventos para los INPUTS (actualizan los sliders)
redInput.addEventListener('input', function() {
    sincronizarSliderConInput(redSlider, redInput);
});

greenInput.addEventListener('input', function() {
    sincronizarSliderConInput(greenSlider, greenInput);
});

blueInput.addEventListener('input', function() {
    sincronizarSliderConInput(blueSlider, blueInput);
});

// Validar al perder el foco (blur) para corregir valores fuera de rango
redInput.addEventListener('blur', function() {
    sincronizarSliderConInput(redSlider, redInput);
});

greenInput.addEventListener('blur', function() {
    sincronizarSliderConInput(greenSlider, greenInput);
});

blueInput.addEventListener('blur', function() {
    sincronizarSliderConInput(blueSlider, blueInput);
});

// Agregar evento al botón de reiniciar
btnReset.addEventListener('click', reiniciar);

// Inicializar
actualizarColor();