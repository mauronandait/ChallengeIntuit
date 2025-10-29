using AutoMapper;
using Clients.Application.DTOs;
using Clients.Domain.Entities;

namespace Clients.Application.Mapping;

public class ClientProfile : Profile
{
    public ClientProfile()
    {
        CreateMap<Client, ClientDto>().ReverseMap();
    }
}
