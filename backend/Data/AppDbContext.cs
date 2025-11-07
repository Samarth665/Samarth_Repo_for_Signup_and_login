using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    /// <summary>
    /// Database context class used by Entity Framework Core
    /// to communicate with the PostgreSQL database.
    /// </summary>
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        /// <summary>
        /// Represents the 'medhjani_user' table in the database.
        /// </summary>
        public DbSet<MedhjaniUser> MedhjaniUsers { get; set; }

        /// <summary>
        /// Configures table mappings and constraints.
        /// </summary>
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Map MedhjaniUser entity to table 'medhjani_user'
            modelBuilder.Entity<MedhjaniUser>().ToTable("medhjani_user");

            // Optional: Add unique constraint on Email (recommended)
            modelBuilder.Entity<MedhjaniUser>()
                .HasIndex(u => u.Email)
                .IsUnique();
        }
    }
}
