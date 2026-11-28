using Microsoft.EntityFrameworkCore.Metadata.Internal;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Model
{
    public class User
    {
        [Key]
        [MaxLength(20)]
        public String UserName { get; set; }

        [MaxLength(20)]
        [MinLength(8)]
        [Required]
        public String Password { get; set; }

        [Required]
        public DateTime CreatedOn { get; set; } = DateTime.Now;


        public int RoleId { get; set; }
        public Role Role { get; set; }
    }
}
