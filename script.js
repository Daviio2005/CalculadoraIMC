document.getElementById('imcForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateIMC();
});

function calculateIMC() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    
    // Validaciones
    if (!height || !weight) {
        showError('Por favor completa todos los campos');
        return;
    }
    
    if (height <= 0 || weight <= 0) {
        showError('Los valores deben ser mayores a 0');
        return;
    }
    
    // Convertir altura a metros
    const heightInMeters = height / 100;
    
    // Fórmula: IMC = peso (kg) / altura² (m²)
    const imc = weight / (heightInMeters * heightInMeters);
    
    // Mostrar resultado
    displayResult(imc);
}

function displayResult(imc) {
    const resultDiv = document.getElementById('result');
    const imcValue = document.getElementById('imcValue');
    const imcCategory = document.getElementById('imcCategory');
    const imcDescription = document.getElementById('imcDescription');
    
    imcValue.textContent = imc.toFixed(1);
    
    let category = '';
    let description = '';
    let className = '';
    
    if (imc < 18.5) {
        category = 'Bajo peso';
        description = 'Tu peso está por debajo del rango normal. Consulta con un médico.';
        className = 'underweight';
    } else if (imc >= 18.5 && imc < 25) {
        category = 'Peso normal';
        description = '¡Excelente! Mantienes un peso saludable.';
        className = 'normal';
    } else if (imc >= 25 && imc < 30) {
        category = 'Sobrepeso';
        description = 'Tu peso está por encima del rango normal. Considera actividad física.';
        className = 'overweight';
    } else {
        category = 'Obesidad';
        description = 'Tu peso es superior al rango normal. Consulta con un profesional.';
        className = 'obese';
    }
    
    imcCategory.textContent = category;
    imcCategory.className = `result-category category-${className}`;
    imcDescription.textContent = description;
    
    resultDiv.classList.remove('hidden');
}

function resetForm() {
    document.getElementById('imcForm').reset();
    document.getElementById('result').classList.add('hidden');
    document.getElementById('height').focus();
}

function showError(message) {
    alert(message);
}