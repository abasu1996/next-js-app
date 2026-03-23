export default function ReviewDetail({ params }) {
    return (
        <div>
            <h1>Review Detail</h1>
            <p>Product ID: {params.productId}</p>
            <p>Review ID: {params.reviewId}</p>
        </div>
    );
}