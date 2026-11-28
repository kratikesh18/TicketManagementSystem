using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Model
{
    public class Status
    {

        [Key]
        public int StatusId { get; set; }

        [MaxLength(50)]
        [Required]
        public string Description { get; set; }
    }
}
