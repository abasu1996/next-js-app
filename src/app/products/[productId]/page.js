export default function ProductDetail({ params }) {
    return (
        <div>
            <h1>Product Detail</h1>
            <p>Product ID: {params.productId}</p>
        </div>
    );
}