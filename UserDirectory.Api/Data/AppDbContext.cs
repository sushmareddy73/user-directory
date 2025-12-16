using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using UserDirectory.Api.Models;

namespace UserDirectory.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users => Set<User>();
    }
}
