using Clients.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Clients.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Client> Clients => Set<Client>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Client>(b =>
        {
            b.HasKey(x => x.Id);
            b.Property(x => x.FirstName).IsRequired().HasMaxLength(100);
            b.Property(x => x.LastName).IsRequired().HasMaxLength(100);
            b.Property(x => x.Email).IsRequired().HasMaxLength(200);
            b.Property(x => x.MobilePhone).IsRequired().HasMaxLength(30);
            b.Property(x => x.Cuit).IsRequired().HasMaxLength(20);
            b.HasIndex(x => x.Cuit).IsUnique();
        });

        modelBuilder.Entity<Client>().HasData(
            new Client{ Id = 1, FirstName = "Juan", LastName = "Pérez", Email = "juan.perez@example.com", MobilePhone = "+5491112345678", Cuit = "20123456789", Address = "Calle Falsa 123", BirthDate = new DateOnly(1990,5,12)},
            new Client{ Id = 2, FirstName = "María", LastName = "Gómez", Email = "maria.gomez@example.com", MobilePhone = "+5491123456789", Cuit = "27111222333", Address = "Av. Siempreviva 742", BirthDate = new DateOnly(1985,3,2)}
        );
    }
}
