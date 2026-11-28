using Capstone.DAL.Model;
using Capstone.DAL.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.InteropServices;


namespace Capstone.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ITSRPAPIController : ControllerBase
    {


        private readonly IRepository _repository;

        public ITSRPAPIController(IRepository repository)
        {
            _repository = repository;
        }



        //Authenticate User
        [HttpGet("Authenticate")]
        public IActionResult Authenticate(string userName, string password)
        {
            User user = new User
            {
                UserName = userName,
                Password = password
            };

            bool result = _repository.Authenticate(user);

            if (!result)
            {
                return NotFound("Invalid username or password");
            }

            User existingUser = _repository.GetUser(userName);

            return Ok(existingUser);    // Implement authentication logic here
            
        }


        //Get All Service Requests
        [HttpGet("GetAllRequest")]
        public IActionResult GetAllRequest()
        {
            var requests = _repository.ViewRequests(); 

            if (requests == null || requests.Count == 0) { 
                return NotFound("No service requests found");
            }
            return Ok(requests);
        }


        //Get Requests by username
        [HttpGet("GetRequestByuserName")]
        public IActionResult GetRequestByUN(string userName)
        {
            var requests = _repository.ViewRequests(userName);
            if (requests == null || requests.Count == 0) 
            {
                return NotFound("No service requests found for this user"); 
            }
            return Ok(requests);
        }


        //Reopen an Existing Request
        [HttpPost("reopen")]
        public IActionResult ReOpenRequest(ServiceRequest request)
        {
            if (!ModelState.IsValid) { 
                return BadRequest(ModelState);
            }
            bool result = _repository.ReOpenRequest(request);
            if (!result) { 
                return NotFound("Service request not found");
            }

            var updatedRequest = _repository.GetRequestById(request.RequestId); 
            return Ok(updatedRequest);
        }


        //Create a New Service Request
        [HttpPost("CreateNewSerRequest")]
        public IActionResult Post(ServiceRequest newRequest)
        {
            if (!ModelState.IsValid) {
                return BadRequest(ModelState);
            }
            int requestId = _repository.RaiseRequest(newRequest);
            return CreatedAtAction(nameof(GetRequestById), new { reqId = requestId }, newRequest);
        }


        //Get Service Request by ID
        [HttpGet("GetRequestById")]
        public ServiceRequest GetRequestById(int reqId)
        {
            return _repository.GetRequestById(reqId);
        }


        //get user details 
        [HttpGet("GetUser")]
        public IActionResult GetUser(string userName)
        {
            var user = _repository.GetUser(userName);
            if (user == null) {
                return NotFound("User not found");
            }
            return Ok(user);
        }


        //Close a Service Request
        [HttpGet("CloseRequest")]
        public IActionResult CloseRequest(int id)
        {
            var request = _repository.GetRequestById(id); 
            if (request == null) {
                return NotFound("Service request not found");
            }
            bool result = _repository.CloseRequest(id); 
            if (!result) { 
                return NotFound("Unable to close service request"); 
            }
            return Ok("Service request closed successfully");
        }


        //Delete a Service Request
        [HttpGet("Delete")]
        public IActionResult Delete(int id)
        {
            bool result = _repository.DeleteRequest(id); 
            if (!result) { 
                return NotFound("Service request not found");
            }
            return Ok("Service request deleted successfully");
        }

    }
}
