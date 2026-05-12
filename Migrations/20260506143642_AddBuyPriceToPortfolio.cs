using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace StockSimAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddBuyPriceToPortfolio : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "BuyPrice",
                table: "Portfolios",
                type: "decimal(65,30)",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BuyPrice",
                table: "Portfolios");
        }
    }
}
