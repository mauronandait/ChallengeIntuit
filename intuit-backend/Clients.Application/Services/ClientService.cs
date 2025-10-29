using AutoMapper;
using Clients.Application.Abstractions;
using Clients.Application.DTOs;
using Clients.Application.Interfaces;
using Clients.Domain.Entities;
using FluentValidation;

namespace Clients.Application.Services;

public class ClientService : IClientService
{
    private readonly IClientRepository _repo;
    private readonly IValidator<ClientDto> _validator;
    private readonly IMapper _mapper;

    public ClientService(IClientRepository repo, IValidator<ClientDto> validator, IMapper mapper)
    {
        _repo = repo;
        _validator = validator;
        _mapper = mapper;
    }

    public async Task<List<ClientDto>> GetAllAsync(CancellationToken ct = default)
    {
        var list = await _repo.GetAllAsync(ct);
        return _mapper.Map<List<ClientDto>>(list);
    }

    public async Task<ClientDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct);
        return entity is null ? null : _mapper.Map<ClientDto>(entity);
    }

    public async Task<List<ClientDto>> SearchByNameAsync(string name, CancellationToken ct = default)
    {
        var list = await _repo.SearchByNameAsync(name, ct);
        return _mapper.Map<List<ClientDto>>(list);
    }

    public async Task<ClientDto> InsertAsync(ClientDto dto, CancellationToken ct = default)
    {
        await _validator.ValidateAndThrowAsync(dto, ct);
        if (await _repo.IdExistsAsync(dto.Id, ct))
            throw new InvalidOperationException($"Ya existe un cliente con ID {dto.Id}");
        if (await _repo.CuitExistsAsync(dto.Cuit, null, ct))
            throw new InvalidOperationException("Ya existe un cliente con el mismo CUIT");

        var entity = _mapper.Map<Client>(dto);
        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<ClientDto>(entity);
    }

    public async Task<ClientDto?> UpdateAsync(int id, ClientDto dto, CancellationToken ct = default)
    {
        if (id != dto.Id)
            throw new InvalidOperationException("El ID del path no coincide con el del cuerpo");

        await _validator.ValidateAndThrowAsync(dto, ct);
        var existing = await _repo.GetByIdAsync(id, ct);
        if (existing is null) return null;
        if (await _repo.CuitExistsAsync(dto.Cuit, id, ct))
            throw new InvalidOperationException("Ya existe un cliente con el mismo CUIT");

        _mapper.Map(dto, existing);
        _repo.Update(existing);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<ClientDto>(existing);
    }
}
