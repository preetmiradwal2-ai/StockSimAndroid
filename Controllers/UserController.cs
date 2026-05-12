using Microsoft.AspNetCore.Mvc;
using StockSimAPI.Data;
using StockSimAPI.Models;

namespace StockSimAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UserController(AppDbContext context)
        {
            _context = context;
        }

        // SIGNUP
        [HttpPost("signup")]
        public IActionResult Signup(User user)
        {
            var existingUser = _context.Users
                .FirstOrDefault(u => u.Email == user.Email);

            if (existingUser != null)
            {
                return BadRequest("Email already exists");
            }

            user.Balance = 10000;

            _context.Users.Add(user);

            _context.SaveChanges();

            return Ok(user);
        }

        // LOGIN
        [HttpPost("login")]
        public IActionResult Login(string email, string password)
        {
            var user = _context.Users.FirstOrDefault(
                u => u.Email == email &&
                     u.Password == password
            );

            if (user == null)
            {
                return BadRequest("Invalid email or password");
            }

            return Ok(user);
        }

        // GET USERS
        [HttpGet]
        public IActionResult GetUsers()
        {
            return Ok(_context.Users.ToList());
        }

        // BUY STOCK
        [HttpPost("buy")]
        public IActionResult BuyStock(
            int userId,
            int stockId,
            int quantity)
        {
            var user = _context.Users
                .FirstOrDefault(u => u.Id == userId);

            if (user == null)
            {
                return BadRequest("User not found");
            }

            var stock = _context.Stocks
                .FirstOrDefault(s => s.Id == stockId);

            if (stock == null)
            {
                return BadRequest("Stock not found");
            }

            decimal totalPrice = stock.Price * quantity;

            if (user.Balance < totalPrice)
            {
                return BadRequest("Insufficient balance");
            }

            user.Balance -= totalPrice;

            var existingPortfolio = _context.Portfolios
                .FirstOrDefault(
                    p => p.UserId == userId &&
                         p.StockId == stockId
                );

            if (existingPortfolio != null)
            {
                existingPortfolio.Quantity += quantity;
            }
            else
            {
                var portfolio = new Portfolio
                {
                    UserId = userId,
                    StockId = stockId,
                    Quantity = quantity,
                    BuyPrice = stock.Price
                };

                _context.Portfolios.Add(portfolio);
            }

            _context.SaveChanges();

            return Ok(new
            {
                Message = "Stock purchased successfully",
                RemainingBalance = user.Balance
            });
        }

        // SELL STOCK
        [HttpPost("sell")]
        public IActionResult SellStock(
            int userId,
            int stockId,
            int quantity)
        {
            var user = _context.Users
                .FirstOrDefault(u => u.Id == userId);

            if (user == null)
            {
                return BadRequest("User not found");
            }

            var stock = _context.Stocks
                .FirstOrDefault(s => s.Id == stockId);

            if (stock == null)
            {
                return BadRequest("Stock not found");
            }

            var portfolio = _context.Portfolios
                .FirstOrDefault(
                    p => p.UserId == userId &&
                         p.StockId == stockId
                );

            if (portfolio == null)
            {
                return BadRequest("Stock not owned");
            }

            if (portfolio.Quantity < quantity)
            {
                return BadRequest(
                    "Not enough quantity"
                );
            }

            decimal sellValue = stock.Price * quantity;

            user.Balance += sellValue;

            portfolio.Quantity -= quantity;

            if (portfolio.Quantity == 0)
            {
                _context.Portfolios.Remove(portfolio);
            }

            _context.SaveChanges();

            return Ok(new
            {
                Message = "Stock sold successfully",
                RemainingBalance = user.Balance
            });
        }

        // PORTFOLIO
        [HttpGet("portfolio/{userId}")]
        public IActionResult GetPortfolio(int userId)
        {
            var portfolio = _context.Portfolios
                .Where(p => p.UserId == userId)
                .Join(
                    _context.Stocks,
                    p => p.StockId,
                    s => s.Id,
                    (p, s) => new
                    {
                        p.StockId,
                        StockName = s.Name,
                        s.Symbol,
                        p.Quantity,
                        p.BuyPrice,
                        CurrentPrice = s.Price,
                        ProfitLoss =
                            (s.Price - p.BuyPrice)
                            * p.Quantity
                    }
                )
                .ToList();

            return Ok(portfolio);
        }
    }
}