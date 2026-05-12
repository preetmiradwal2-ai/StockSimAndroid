namespace StockSimAPI.Models
{
    public class Portfolio
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public int StockId { get; set; }

        public int Quantity { get; set; }

        public decimal BuyPrice { get; set; }
    }
}