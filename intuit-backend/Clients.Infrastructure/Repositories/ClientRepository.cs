using Clients.Application.Abstractions;
using Clients.Domain.Entities;
using Clients.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Clients.Infrastructure.Repositories;

public class ClientRepository : IClientRepository
{
    private readonly AppDbContext _db;
    public ClientRepository(AppDbContext db) => _db = db;

    public Task<List<Client>> GetAllAsync(CancellationToken ct = default)
        => _db.Clients.AsNoTracking().OrderBy(x => x.Id).ToListAsync(ct);

    public Task<Client?> GetByIdAsync(int id, CancellationToken ct = default)
        => _db.Clients.FirstOrDefaultAsync(x => x.Id == id, ct);

    public Task<List<Client>> SearchByNameAsync(string name, CancellationToken ct = default)
    {
        name = name.Trim();
        return _db.Clients
            .AsNoTracking()
            .Where(x => EF.Functions.Like(x.FirstName + " " + x.LastName, $"%{name}%"))
            .OrderBy(x => x.LastName).ThenBy(x => x.FirstName)
            .ToListAsync(ct);
    }

    public Task<bool> IdExistsAsync(int id, CancellationToken ct = default)
        => _db.Clients.AsNoTracking().AnyAsync(x => x.Id == id, ct);

    public Task<bool> CuitExistsAsync(string cuit, int? excludeId = null, CancellationToken ct = default)
    {
        cuit = cuit.Replace("-", "");
        var query = _db.Clients.AsNoTracking().Where(x => x.Cuit == cuit);
        if (excludeId.HasValue) query = query.Where(x => x.Id != excludeId.Value);
        return query.AnyAsync(ct);
    }

    public async Task AddAsync(Client client, CancellationToken ct = default)
    {
        client.Cuit = client.Cuit.Replace("-", "");
        await _db.Clients.AddAsync(client, ct);
    }

    public void Update(Client client)
    {
        client.Cuit = client.Cuit.Replace("-", "");
        _db.Clients.Update(client);
    }

    public Task<int> SaveChangesAsync(CancellationToken ct = default) => _db.SaveChangesAsync(ct);
}
