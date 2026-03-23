export default async function ReviewDetail({ params }) {
    const {productId, reviewId} = await params;
    return (
        <div>
            <h1>Review Detail</h1>
            <p>Product ID: {productId}</p>
            <p>Review ID: {reviewId}</p>
        </div>
    );
}