import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../features/products/productsApi";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { toast } from "react-toastify";

// → seçilmiş məhsulu göstərmək
function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const dispatch = useDispatch();

        const handleAdd = () => {
     dispatch(addToCart(product));
     toast.success("Product added to cart");
  };

    useEffect(() => {
        const getProduct = async () => {
            const data = await fetchProductById(id);
            setProduct(data);
        };

        getProduct();

    }, [id]);

    if (!product) {
        return <p>Loading...</p>
    }

    return (
        <div className="product-detalis">
           
            <h1>{product.title}</h1>
             
        <div className="product-image">
            <img src={product.image} alt={product.title} />
        </div>    
               
        <div className="product-info"> 
            <h2>{product.title}</h2>   
            
        <p className="price">Price: ${product.price}</p>

        <p className="description">
            {product.description}
        </p>
            
         <button className="add-card"onClick={handleAdd}>
           Add to Cart
        </button>    
      </div>  

  </div>
    );
}

export default ProductDetails;