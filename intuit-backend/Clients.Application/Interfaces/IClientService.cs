using Clients.Application.DTOs;

namespace Clients.Application.Interfaces;

public interface IClientService
{
    Task<List<ClientDto>> GetAllAsync(CancellationToken ct = default);
    Task<ClientDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<List<ClientDto>> SearchByNameAsync(string name, CancellationToken ct = default);
    Task<ClientDto> InsertAsync(ClientDto dto, CancellationToken ct = default);
    Task<ClientDto?> UpdateAsync(int id, ClientDto dto, CancellationToken ct = default);
}
