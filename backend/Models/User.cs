using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    /// <summary>
    /// Represents a single employee/user record in the system.
    /// Maps directly to the PostgreSQL table 'medhjani_user'.
    /// Used for authentication, role management, and employee details.
    /// </summary>
    [Table("medhjani_user")]
    public class MedhjaniUser
    {
        /// <summary>
        /// Unique ID for each user.
        /// Format example: ADM001, MGR002, EMP010
        /// This is generated automatically using PostgreSQL trigger & function.
        /// </summary>
        [Key] // Marks this as the primary key of the table
        [Column("user_id")]
        public string UserId { get; set; } = string.Empty;

        /// <summary>
        /// Full name of the user (first + last name).
        /// Required for identification in the dashboard and reports.
        /// </summary>
        [Required]
        [Column("full_name")]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        /// <summary>
        /// Email ID used for login and communication.
        /// Should be unique in the database.
        /// </summary>
        [Required]
        [Column("email")]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;

        /// <summary>
        /// Encrypted (hashed) password for authentication.
        /// Never store plain text passwords!
        /// </summary>
        [Required]
        [Column("password")]
        [StringLength(255)]
        public string Password { get; set; } = string.Empty;

        /// <summary>
        /// Defines the access level of the user.
        /// Possible values: "Admin", "Manager", "Employee"
        /// Used to control permissions in the application.
        /// </summary>
        [Required]
        [Column("role")]
        [StringLength(20)]
        public string Role { get; set; } = string.Empty;

        /// <summary>
        /// The date on which the user joined the organization.
        /// Automatically set to current date by the database when inserted.
        /// </summary>
        [Column("date_joined")]
        public DateTime? DateJoined { get; set; }

        /// <summary>
        /// Status of the user account.
        /// Default value = "Active".
        /// Other possible values: "Inactive", "Suspended", etc.
        /// </summary>
        [Column("status")]
        [StringLength(10)]
        public string Status { get; set; } = "Active";
    }
}
