export default async function docs({params}){
    const {slug} = await params;
    return (
        <div>
            <h1>Documentation</h1>
            <p>Slug: {slug.join('/')}</p>
        </div>
    );
}