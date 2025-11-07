using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;
using System;
using System.Threading.Tasks;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // -------------------- LOGIN API --------------------
        /// <summary>
        /// Verifies user credentials based on email and password.
        /// </summary>
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            // Authenticate user (plaintext check for now; use hashing in production)
            var user = await _context.MedhjaniUsers
                .FirstOrDefaultAsync(u => u.Email == request.Email && u.Password == request.Password);

            if (user == null)
                return Unauthorized(new { message = "Invalid email or password." });

            // Successful login → return user info
            return Ok(new
            {
                message = "Login successful",
                username = user.FullName,
                role = user.Role
            });
        }

        // -------------------- REGISTER API --------------------
        /// <summary>
        /// Registers a new user (Admin, Manager, or Employee).
        /// </summary>
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            // Validate required fields
            if (string.IsNullOrEmpty(request.Email) ||
                string.IsNullOrEmpty(request.FullName) ||
                string.IsNullOrEmpty(request.Password) ||
                string.IsNullOrEmpty(request.Role))
            {
                return BadRequest(new { message = "Please fill all required fields." });
            }

            // Check for existing email
            bool userExists = await _context.MedhjaniUsers
                .AnyAsync(u => u.Email == request.Email);

            if (userExists)
                return BadRequest(new { message = "User with this Email already exists." });

            // Create new user record
            var user = new MedhjaniUser
            {
                // PostgreSQL trigger will auto-generate the UserId (e.g. ADM001, MGR002)
                UserId = "",

                FullName = request.FullName,
                Email = request.Email,
                Password = request.Password, // ⚠️ Use a hashed password in production
                Role = request.Role,

                // ✅ FIX: Use UTC to avoid PostgreSQL timezone error
                DateJoined = DateTime.UtcNow,

                Status = "Active"
            };

            // Save to database
            _context.MedhjaniUsers.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new { message = "User registered successfully." });
        }
    }

    // -------------------- REQUEST MODELS --------------------
    /// <summary>
    /// Represents login request payload.
    /// </summary>
    public class LoginRequest
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    /// <summary>
    /// Represents registration request payload.
    /// </summary>
    public class RegisterRequest
    {
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty; // Admin / Manager / Employee
    }
}
