using Microsoft.AspNetCore.Mvc;
using StockSimAPI.Data;
using StockSimAPI.Models;

namespace StockSimAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StockController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StockController(AppDbContext context)
        {
            _context = context;
        }

        // GET ALL STOCKS
        [HttpGet]
        public IActionResult GetStocks()
        {
            return Ok(_context.Stocks.ToList());
        }

        // ADD STOCK
        [HttpPost]
        public IActionResult AddStock(Stock stock)
        {
            _context.Stocks.Add(stock);

            _context.SaveChanges();

            return Ok(stock);
        }

        // DELETE STOCK
        [HttpDelete("{id}")]
        public IActionResult DeleteStock(int id)
        {
            var stock = _context.Stocks
                .FirstOrDefault(s => s.Id == id);

            if (stock == null)
            {
                return NotFound("Stock not found");
            }

            _context.Stocks.Remove(stock);

            _context.SaveChanges();

            return Ok("Stock deleted successfully");
        }

        // LIVE PRICE UPDATE
        [HttpPost("update-prices")]
        public IActionResult UpdatePrices()
        {
            Random random = new Random();

            var stocks = _context.Stocks.ToList();

            foreach (var stock in stocks)
            {
                decimal change =
                    Convert.ToDecimal(random.Next(-50, 50));

                stock.Price += change;

                if (stock.Price < 10)
                {
                    stock.Price = 10;
                }
            }

            _context.SaveChanges();

            return Ok(stocks);
        }
    }
}