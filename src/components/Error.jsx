function Error() {
  return (
    <h2
      style={{
             display:"flex",
            flexDirection:"column",
            justifyContent:"center",
            alignItems:"center",
            textAlign:"center",
           fontSize: "20px",
        border: "2px solid gray",
           marginTop: "500px",
           marginLeft:"900px",
        color: "black",
        backgroundColor: "rgb(237, 139, 139)",
        width: "400px",
        height: "100px",
        padding: "20px",
        fontSize:"30px",
      }}
    >
      Something went wrong!
    </h2>
  );
}

export default Error;
