using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Model
{
    public class ServiceRequest
    {
        [Key]
        public int RequestId { get; set; }


        [MaxLength(50)]
        [Required]
        public string Description { get; set; }

        [MaxLength(100)]
        [Required]
        public string Details { get; set; }

        [MaxLength(20)]
        [Required]
        public string RaisedBy { get; set; }


        [Required]
        public DateTime RaisedOn { get; set; } = DateTime.Now;


        [MaxLength(50)]
        [Required]
        public string Justification { get; set; }


        public int ReqStatus { get; set; } = 1;
    
        public Status? Status { get; set; }

    }
}
