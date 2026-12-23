using Microsoft.Azure.Functions.Worker;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Npgsql;
using Thelegend107.Data.Lib;
using Thelegend107.Data.Lib.Services;

string? connectionString = Environment.GetEnvironmentVariable("datawarehousePostgreSqlDb");
NpgsqlConnectionStringBuilder pooledConnection = new NpgsqlConnectionStringBuilder(connectionString) { MaxPoolSize = 5, ConnectionIdleLifetime = 30 };
DbContextOptions<DatawarehouseContext> contextOptions = new DbContextOptionsBuilder<DatawarehouseContext>().UseNpgsql(pooledConnection.ConnectionString).Options;

IHost host = new HostBuilder()
    .ConfigureFunctionsWorkerDefaults()
    .ConfigureServices(services =>
    {
        services.AddApplicationInsightsTelemetryWorkerService();
        services.ConfigureFunctionsApplicationInsights();

        services.AddScoped(_ => new UserService(new DatawarehouseContext(contextOptions)));
        services.AddScoped(_ => new EducationService(new DatawarehouseContext(contextOptions)));
        services.AddScoped(_ => new WorkExperienceService(new DatawarehouseContext(contextOptions)));
        services.AddScoped(_ => new SkillService(new DatawarehouseContext(contextOptions)));
        services.AddScoped(_ => new CertificateService(new DatawarehouseContext(contextOptions)));
        services.AddScoped(_ => new LinkService(new DatawarehouseContext(contextOptions)));
    })
    .Build();

host.Run();
