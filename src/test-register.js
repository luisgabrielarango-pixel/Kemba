// Test para verificar el endpoint de registro
const testRegistration = async () => {
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        firstName: 'Test',
        lastName: 'Usuario',
        email: 'test@example.com',
        password: 'test123',
        phone: '1234567890'
      })
    });

    const data = await response.json();
    console.log('Response status:', response.status);
    console.log('Response data:', data);

    if (response.ok) {
      console.log('✅ Registro exitoso!');
      console.log('Token:', data.token);
      console.log('Usuario:', data.user);
    } else {
      console.log('❌ Error en el registro:', data.message);
    }
  } catch (error) {
    console.error('❌ Error de conexión:', error);
  }
};

// Agregar botón de prueba
const testButton = document.createElement('button');
testButton.textContent = 'Probar Registro';
testButton.style.position = 'fixed';
testButton.style.top = '10px';
testButton.style.right = '10px';
testButton.style.zIndex = '9999';
testButton.style.padding = '10px';
testButton.style.backgroundColor = '#8b5fbf';
testButton.style.color = 'white';
testButton.style.border = 'none';
testButton.style.borderRadius = '5px';
testButton.style.cursor = 'pointer';

testButton.onclick = testRegistration;
document.body.appendChild(testButton);

console.log('Test de registro cargado. Haz clic en el botón "Probar Registro"');
