using Clients.Application.Abstractions;
using Clients.Infrastructure.Data;
using Clients.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Clients.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var conn = configuration.GetConnectionString("SqlServer") ?? "";
        services.AddDbContext<AppDbContext>(opt =>
        {
            opt.UseSqlServer(conn);
        });

        services.AddScoped<IClientRepository, ClientRepository>();
        return services;
    }
}
