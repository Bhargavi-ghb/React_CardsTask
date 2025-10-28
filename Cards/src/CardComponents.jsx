export default function CardComponent() {

    const products = [
        { id: 1, name: "Laptop", price: "₹70,000", description: "Powerful and portable.", img: "https://serverbazar.in/wp-content/uploads/2024/11/dell-xps-9345.jpg" },
        { id: 2, name: "Smartphone", price: "₹25,000", description: "High performance and great camera.", img: "https://cdn.britannica.com/09/241709-050-149181B1/apple-iphone-11-2019.jpg" },
        { id: 3, name: "Headphones", price: "₹3,000", description: "Noise cancelling and comfortable.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqSHZXmpJbUDBLnJgjwtBt4Blce2VYSReWdA&s" },
    ];

    const styles = {
        display: "flex",
        gap: "30px",
        justifyContent: "center",
        padding: "20px",
        flexWrap: "wrap"
    };

    const imgStyle = {
        width: "200px",
        borderRadius: "10px",
        height:"200px"
    };

    const cardStyles = {
        border: "1px solid #ccc",
        padding: "20px",
        textAlign: "center",
        borderRadius: "20px",
        boxShadow: "3px 4px 10px rgba(0,0,0,0.1)",
        width: "250px",
        backgroundColor: "#fff",
    };
    return (
        <>

            <h1 style={{textAlign:"center"}}>Products</h1>
            <div id="container" style={styles}>

                {products.map((product) => (
                    <div key={product.id} style={cardStyles}>
                        <img src={product.img} alt={product.name} style={imgStyle} />
                        <p >{product.name}</p>
                        <p>{product.price}</p>
                        <p>{product.description}</p>

                    </div>


                ))}
            </div>

        </>
    );

}