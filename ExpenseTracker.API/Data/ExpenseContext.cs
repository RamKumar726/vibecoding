using Microsoft.EntityFrameworkCore;
using ExpenseTracker.API.Models;

namespace ExpenseTracker.API.Data
{
    public class ExpenseContext : DbContext
    {
        public ExpenseContext(DbContextOptions<ExpenseContext> options) : base(options)
        {
        }

        public DbSet<Expense> Expenses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Expense>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Amount).HasPrecision(18, 2);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("GETDATE()");
                entity.Property(e => e.Title).HasMaxLength(200);
                entity.Property(e => e.Description).HasMaxLength(500);
                entity.Property(e => e.Category).HasMaxLength(100);
            });

            // Seed data
            modelBuilder.Entity<Expense>().HasData(
                new Expense
                {
                    Id = 1,
                    Title = "Groceries",
                    Description = "Weekly grocery shopping",
                    Amount = 125.50m,
                    Category = "Food",
                    Date = new DateTime(2025, 7, 30, 10, 0, 0, DateTimeKind.Utc),
                    CreatedAt = new DateTime(2025, 7, 30, 10, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 7, 30, 10, 0, 0, DateTimeKind.Utc)
                },
                new Expense
                {
                    Id = 2,
                    Title = "Gas",
                    Description = "Fuel for car",
                    Amount = 45.00m,
                    Category = "Transportation",
                    Date = new DateTime(2025, 8, 1, 10, 0, 0, DateTimeKind.Utc),
                    CreatedAt = new DateTime(2025, 8, 1, 10, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 1, 10, 0, 0, DateTimeKind.Utc)
                },
                new Expense
                {
                    Id = 3,
                    Title = "Coffee",
                    Description = "Morning coffee at cafe",
                    Amount = 5.50m,
                    Category = "Food",
                    Date = new DateTime(2025, 8, 4, 10, 0, 0, DateTimeKind.Utc),
                    CreatedAt = new DateTime(2025, 8, 4, 10, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 4, 10, 0, 0, DateTimeKind.Utc)
                }
            );
        }
    }
} 