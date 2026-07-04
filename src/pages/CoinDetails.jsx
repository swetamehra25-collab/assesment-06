import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import Error from "../components/Error";

function CoinDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCoin(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <Error />;

  return (
    <div style={{ padding: "20px",
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        border:"2px solid black",
        marginTop:"300px",
        height:"500px",
        width:"400px",
        marginLeft:"800px"
       

     }}>
      <h1>{coin.name}</h1>

      <img src={coin.image.small} alt={coin.name} />

      <p>
        <b>Current Price:</b> ${coin.market_data.current_price.usd}
      </p>

      <p>
        <b>Market Rank:</b> {coin.market_cap_rank}
      </p>

      <button onClick={() => navigate("/")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default CoinDetails;