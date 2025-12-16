# Base image with .NET 8 runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime

# Set working directory inside container
WORKDIR /app

# Copy published output to container
COPY bin/Release/net8.0/publish/ .

# Expose port (Kestrel listens on 8080 inside container)
EXPOSE 8080

# Start the application
ENTRYPOINT ["dotnet", "UserDirectory.Api.dll"]
