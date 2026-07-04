import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import Error from "../components/Error";

function Dashboard() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
    )
      .then((res) => res.json())
      .then((data) => {
        setCoins(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error />;

 return (
  <div style={{ padding: "50px" }}>
    <h1>Top Cryptocurrencies</h1>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "40px",
      }}
    >
      {coins.map((coin) => (
        <div
          key={coin.id}
          style={{
            border: "2px solid gray",
            padding: "10px",
            borderRadius: "20px",
          }}
        >
          <img src={coin.image} alt={coin.name} width="40" />

          <h3>{coin.name}</h3>

          <p>Price: ${coin.current_price}</p>

          <Link to={`/coin/${coin.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  </div>
);
}

export default Dashboard;