import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [stocks, setStocks] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [money, setMoney] = useState(100000);
  const [profit, setProfit] = useState(0);

  const [showPortfolio, setShowPortfolio] = useState(false);

  const [loggedIn, setLoggedIn] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [signupMode, setSignupMode] = useState(false);

  // LOAD SAVED GAME
  useEffect(() => {

    const savedPortfolio =
      localStorage.getItem("portfolio");

    const savedMoney =
      localStorage.getItem("money");

    const savedProfit =
      localStorage.getItem("profit");

    const savedUser =
      localStorage.getItem("loggedIn");

    const savedUsername =
      localStorage.getItem("username");

    if(savedPortfolio){
      setPortfolio(
        JSON.parse(savedPortfolio)
      );
    }

    if(savedMoney){
      setMoney(
        JSON.parse(savedMoney)
      );
    }

    if(savedProfit){
      setProfit(
        JSON.parse(savedProfit)
      );
    }

    if(savedUser){
      setLoggedIn(true);
    }

    if(savedUsername){
      setUsername(savedUsername);
    }

  }, []);

  // SAVE GAME
  useEffect(() => {

    localStorage.setItem(
      "portfolio",
      JSON.stringify(portfolio)
    );

    localStorage.setItem(
      "money",
      JSON.stringify(money)
    );

    localStorage.setItem(
      "profit",
      JSON.stringify(profit)
    );

    localStorage.setItem(
      "username",
      username
    );

  }, [portfolio, money, profit, username]);

  // LOAD STOCKS
  useEffect(() => {

    fetch("http://localhost:5128/api/Stock")
      .then((response) => response.json())
      .then((data) => {

        const updatedStocks = data.map((stock) => ({
          ...stock,
          livePrice: stock.price,
          points: generateGraph()
        }));

        setStocks(updatedStocks);
      });

  }, []);

  const generateGraph = () => {

    let points = "0,70 ";

    for (let i = 1; i <= 10; i++) {

      const x = i * 30;

      const y =
        Math.floor(Math.random() * 40 + 20);

      points += `${x},${y} `;
    }

    return points;
  };

  // REALISTIC LIVE PRICE UPDATE
  useEffect(() => {

    const interval = setInterval(() => {

      setStocks((prevStocks) =>
        prevStocks.map((stock) => {

          const movement =
            Math.floor(Math.random() * 6 - 3);

          return {

            ...stock,

            livePrice:
              stock.livePrice + movement,

            points: generateGraph()

          };

        })
      );

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  // BUY STOCK
  const buyStock = (stock) => {

    if (money >= stock.livePrice) {

      setPortfolio([
        ...portfolio,
        stock
      ]);

      setMoney(
        money - stock.livePrice
      );

      alert(
        `Bought ${stock.name} 🚀`
      );

    } else {

      alert(
        "Not enough balance ❌"
      );
    }
  };

  // SELL STOCK
  const sellStock = (index) => {

    const stock = portfolio[index];

    const updatedPortfolio =
      [...portfolio];

    updatedPortfolio.splice(index, 1);

    setPortfolio(updatedPortfolio);

    setMoney(
      money + stock.livePrice
    );

    setProfit(
      profit +
      (
        stock.livePrice -
        stock.price
      )
    );

    alert(
      `Sold ${stock.name} 💰`
    );
  };

  // LOGIN
  const loginUser = () => {

    if(username && password){

      localStorage.setItem(
        "loggedIn",
        "true"
      );

      setLoggedIn(true);

    } else {

      alert("Enter details");
    }
  };

  // LOGIN SCREEN
  if(!loggedIn){

    return (

      <div className="login-page">

        <div className="login-box">

          <h1>📈 StockSim Pro</h1>

          <h2>
            {
              signupMode ?
              "Create Account" :
              "Login"
            }
          </h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            className="buy-btn"
            onClick={loginUser}
          >
            {
              signupMode ?
              "Sign Up" :
              "Login"
            }
          </button>

          <p
            className="switch-text"
            onClick={() =>
              setSignupMode(!signupMode)
            }
          >
            {
              signupMode ?
              "Already have account? Login" :
              "New user? Create account"
            }
          </p>

        </div>

      </div>
    );
  }

  // MAIN APP
  return (

    <div className="app">

      <div className="navbar">

        <h1>📈 StockSim Pro</h1>

        <div className="wallet-box">

          <h3>
            💰 ₹ {money}
          </h3>

          <h3>
            📊 Profit:
            ₹ {profit}
          </h3>

          <button
            className="portfolio-btn"
            onClick={() => {

              localStorage.removeItem(
                "loggedIn"
              );

              window.location.reload();

            }}
          >
            Logout
          </button>

        </div>

      </div>

      <div className="hero">

        <h2>
          Welcome {username} 🚀
        </h2>

        <p>
          Build your portfolio and
          become the ultimate trader.
        </p>

      </div>

      <div className="learning-box">

        <h2>
          📚 Trading Tip
        </h2>

        <p>
          Diversifying your investments
          reduces overall risk in the
          stock market.
        </p>

      </div>

      <button
        className="portfolio-btn"
        onClick={() =>
          setShowPortfolio(true)
        }
      >
        Portfolio (
        {portfolio.length}
        )
      </button>

      <div className="stock-grid">

        {stocks.map((stock) => (

          <div
            className="stock-card"
            key={stock.id}
          >

            <div className="top-row">

              <h2>{stock.name}</h2>

              <span className="symbol">
                {stock.symbol}
              </span>

            </div>

            <h3>
              ₹ {stock.livePrice}
            </h3>

            <div className="graph">

              <svg
                viewBox="0 0 300 80"
                preserveAspectRatio="none"
              >

                <polyline
                  fill="none"
                  stroke="#00ffcc"
                  strokeWidth="4"
                  points={stock.points}
                />

              </svg>

            </div>

            <button
              className="buy-btn"
              onClick={() =>
                buyStock(stock)
              }
            >
              Buy Stock
            </button>

          </div>

        ))}

      </div>

      {showPortfolio && (

        <div className="modal">

          <div className="modal-content">

            <h2>
              Your Portfolio
            </h2>

            {

              portfolio.length === 0 ?

              (

                <p>
                  No Stocks Bought
                </p>

              ) :

              (

                portfolio.map(
                  (stock, index) => (

                  <div
                    className="portfolio-item"
                    key={index}
                  >

                    <div>

                      <h3>
                        {stock.name}
                      </h3>

                      <p>
                        ₹ {stock.livePrice}
                      </p>

                    </div>

                    <button
                      className="sell-btn"
                      onClick={() =>
                        sellStock(index)
                      }
                    >
                      Sell
                    </button>

                  </div>

                ))
              )
            }

            <button
              className="close-btn"
              onClick={() =>
                setShowPortfolio(false)
              }
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;