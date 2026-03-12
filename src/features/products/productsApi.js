export async function fetchProducts(page = 1, limit = 10) {
  const start = (page - 1) * limit;

  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();

  const extended = [...data, ...data, ...data, ...data]; // məhsulları artırır

  return extended.slice(start, start + limit);
}

 export async function fetchProductById(id) {
     const response = await fetch(`https://fakestoreapi.com/products/${id}`);
     const data = await response.json();
   return data;
 }