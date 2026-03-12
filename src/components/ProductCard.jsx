import { Link } from "react-router-dom";


function ProductCard({ product }) {

    return (
        <div className="prodCard">

            <img className="prodImg"
               src={product.image}
               alt={product.title}
            />

            <h3>{product.title}</h3>
            
            <p>Price: ${product.price}</p>


            <Link className="product-link" to={`/products/${product.id}`} >
            View Detalis 
            </Link>
        </div>
    );
}

export default ProductCard;