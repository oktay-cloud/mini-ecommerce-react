import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";


// bütün məhsulları gətirmək
const Products = () => {
    const dispatch = useDispatch();
    const { products, loading, error, page, hasMore } = useSelector((state) => state.products);
    const [search, setSearch] = useState("");

        useEffect(() => {
           dispatch(getProducts());
         }, [dispatch]);

        // scroll ilə yeni məhsul yükləmək
   useEffect(() => {
  const handleScroll = () => {
    if (
      window.innerHeight + document.documentElement.scrollTop + 1 >=
        document.documentElement.scrollHeight &&
      !loading &&
      hasMore
    ) {
      dispatch(getProducts(page));
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, [loading, hasMore, page, dispatch]);
   

         // search filter
    const filteredProducts = products.filter((p) => 
        p.title.toLowerCase().includes(search.toLowerCase())
    );
    
         
    return (
        <div>
            <h1>Products</h1>

            <input
              className="search-input"
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading && (
               <div style={{ textAlign: "center", marginTop: "40px" }}>
                <p>Loading...</p>
                </div>
            )}

            {error && <p>Error: {error}</p>}

              <div className="products-grid">
        {filteredProducts.map((p, index) => (
         <ProductCard key={`${p.id}-${index}`} product={p} />
       ))}
    </div>   

  </div>
        
    );
};

export default Products;