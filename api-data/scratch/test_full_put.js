async function testFullPut() {
  try {
    // 1. Create a product
    const postRes = await fetch('https://api.escuelajs.co/api/v1/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: "Test Full Put",
        price: 100,
        description: "Test description",
        categoryId: 1,
        images: ["https://placehold.co/600x400"]
      })
    });
    const product = await postRes.json();
    console.log('Created ID:', product.id);

    // 2. Update it (Full PUT)
    console.log('2. Updating with all fields...');
    const putRes = await fetch(`https://api.escuelajs.co/api/v1/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: "Fully Updated Title",
        price: 200,
        description: "Fully updated description",
        categoryId: 1,
        images: ["https://placehold.co/600x400"]
      })
    });
    console.log('Update Status:', putRes.status);
    const updated = await putRes.json();
    console.log('Updated data:', updated);

  } catch (error) {
    console.error('Error:', error);
  }
}

testFullPut();
