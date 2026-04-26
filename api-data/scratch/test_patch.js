async function testPut() {
  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/products?limit=1');
    const products = await response.json();
    if (products.length === 0) {
      console.log('No products found');
      return;
    }
    const id = products[0].id;
    console.log('Testing PUT on ID:', id);

    const putResponse = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: "Test Put"
      })
    });
    
    console.log('Status:', putResponse.status);
    const data = await putResponse.json();
    console.log('Response data:', data);
  } catch (error) {
    console.error('Error:', error);
  }
}

testPut();
