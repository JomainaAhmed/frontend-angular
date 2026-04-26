async function testLifecycle() {
  try {
    // 1. Create a product
    console.log('1. Creating product...');
    const postRes = await fetch('https://api.escuelajs.co/api/v1/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: "Test Lifecycle Product",
        price: 100,
        description: "Test description",
        categoryId: 1,
        images: ["https://placehold.co/600x400"]
      })
    });
    const product = await postRes.json();
    console.log('Created ID:', product.id);

    // 2. Update it (Partial PUT)
    console.log('2. Updating title...');
    const putRes = await fetch(`https://api.escuelajs.co/api/v1/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: "Updated Title" })
    });
    console.log('Update Status:', putRes.status);
    const updated = await putRes.json();
    console.log('Updated data:', updated);

    // 3. Delete it
    console.log('3. Deleting product...');
    const delRes = await fetch(`https://api.escuelajs.co/api/v1/products/${product.id}`, {
      method: 'DELETE'
    });
    console.log('Delete Status:', delRes.status);

  } catch (error) {
    console.error('Error:', error);
  }
}

testLifecycle();
