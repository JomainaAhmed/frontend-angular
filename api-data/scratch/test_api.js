
async function testPost() {
  const payload = {
    title: "Test Product",
    price: 100,
    description: "A test description",
    categoryId: 1,
    images: ["https://placehold.co/600x400"]
  };

  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response:', data);
  } catch (error) {
    console.error('Error:', error);
  }
}

testPost();
