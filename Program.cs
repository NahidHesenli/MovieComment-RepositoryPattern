using Microsoft.EntityFrameworkCore;
using MovieReview.Data;
using MovieReview.Interfaces;
using MovieReview.Repositories;
using System.Net.Http;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();
builder.Services.AddDbContext<ApplicationDBContext>(options =>
{
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"));
});
builder.Services.AddScoped<IMovieRepository, MovieRepository>();
builder.Services.AddScoped<ICommentRepository,CommentRepository>();

var app = builder.Build();

app.UseSwagger();

app.UseSwaggerUI();

app.UseHttpsRedirection();

app.UseRouting();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    
    // Proxy to Vite dev server in development (before MapControllers)
    app.Use(async (context, next) =>
    {
        var path = context.Request.Path.Value ?? "";
        
        // If it's an API request, let it through
        if (path.StartsWith("/api", StringComparison.OrdinalIgnoreCase) ||
            path.StartsWith("/swagger", StringComparison.OrdinalIgnoreCase) ||
            path.StartsWith("/openapi", StringComparison.OrdinalIgnoreCase))
        {
            await next();
            return;
        }
        
        // Otherwise, proxy to Vite dev server
        using var httpClient = new HttpClient();
        var queryString = context.Request.QueryString.HasValue ? context.Request.QueryString.Value : "";
        var viteUrl = $"http://localhost:5173{path}{queryString}";
        
        try
        {
            var requestMessage = new HttpRequestMessage(new HttpMethod(context.Request.Method), viteUrl);
            
            // Copy headers
            foreach (var header in context.Request.Headers)
            {
                if (!header.Key.Equals("Host", StringComparison.OrdinalIgnoreCase))
                {
                    requestMessage.Headers.TryAddWithoutValidation(header.Key, header.Value.ToArray());
                }
            }
            
            // Copy body for POST, PUT, PATCH
            if (context.Request.ContentLength > 0 && 
                (context.Request.Method == "POST" || context.Request.Method == "PUT" || context.Request.Method == "PATCH"))
            {
                var bodyStream = new MemoryStream();
                await context.Request.Body.CopyToAsync(bodyStream);
                bodyStream.Position = 0;
                requestMessage.Content = new StreamContent(bodyStream);
                if (context.Request.ContentType != null)
                {
                    requestMessage.Content.Headers.ContentType = System.Net.Http.Headers.MediaTypeHeaderValue.Parse(context.Request.ContentType);
                }
            }
            
            var response = await httpClient.SendAsync(requestMessage);
            var content = await response.Content.ReadAsStringAsync();
            
            context.Response.StatusCode = (int)response.StatusCode;
            if (response.Content.Headers.ContentType != null)
            {
                context.Response.ContentType = response.Content.Headers.ContentType.ToString();
            }
            
            await context.Response.WriteAsync(content);
        }
        catch
        {
            // If Vite is not running, return 503
            context.Response.StatusCode = 503;
            await context.Response.WriteAsync("Vite dev server is not running. Please start it with 'npm run dev' in the frontend/movie-review-ui directory.");
        }
    });
}
else
{
    // In production, serve static files
    app.UseStaticFiles();
    
    // Fallback to index.html for SPA routing
    app.MapFallbackToFile("index.html");
}

app.UseAuthorization();

app.MapControllers();

app.Run();
