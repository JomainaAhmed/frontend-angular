async function testExactPost() {
  try {
    const payload = {
      title: "New Angular Product",
      price: 1000,
      description: "Sample product description",
      categoryId: 4,
      images: ["https://placehold.co/600x400"]
    };
    
    console.log('Posting payload:', JSON.stringify(payload, null, 2));

    const response = await fetch('https://api.escuelajs.co/api/v1/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response:', data);
  } catch (error) {
    console.error('Error:', error);
  }
}

testExactPost();
