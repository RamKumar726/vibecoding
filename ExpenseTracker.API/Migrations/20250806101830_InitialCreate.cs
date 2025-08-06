using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ExpenseTracker.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Expenses",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Amount = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    Category = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETDATE()"),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETDATE()")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Expenses", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Expenses",
                columns: new[] { "Id", "Amount", "Category", "CreatedAt", "Date", "Description", "Title", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, 125.50m, "Food", new DateTime(2025, 7, 30, 10, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 7, 30, 10, 0, 0, 0, DateTimeKind.Utc), "Weekly grocery shopping", "Groceries", new DateTime(2025, 7, 30, 10, 0, 0, 0, DateTimeKind.Utc) },
                    { 2, 45.00m, "Transportation", new DateTime(2025, 8, 1, 10, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 8, 1, 10, 0, 0, 0, DateTimeKind.Utc), "Fuel for car", "Gas", new DateTime(2025, 8, 1, 10, 0, 0, 0, DateTimeKind.Utc) },
                    { 3, 5.50m, "Food", new DateTime(2025, 8, 4, 10, 0, 0, 0, DateTimeKind.Utc), new DateTime(2025, 8, 4, 10, 0, 0, 0, DateTimeKind.Utc), "Morning coffee at cafe", "Coffee", new DateTime(2025, 8, 4, 10, 0, 0, 0, DateTimeKind.Utc) }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Expenses");
        }
    }
}
