using Clients.Domain.Entities;

namespace Clients.Application.Abstractions;

public interface IClientRepository
{
    Task<List<Client>> GetAllAsync(CancellationToken ct = default);
    Task<Client?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<List<Client>> SearchByNameAsync(string name, CancellationToken ct = default);
    Task<bool> IdExistsAsync(int id, CancellationToken ct = default);
    Task<bool> CuitExistsAsync(string cuit, int? excludeId = null, CancellationToken ct = default);
    Task AddAsync(Client client, CancellationToken ct = default);
    void Update(Client client);
    Task<int> SaveChangesAsync(CancellationToken ct = default);
}
