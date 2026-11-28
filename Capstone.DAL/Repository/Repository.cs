using Capstone.DAL.Model;
using System;
using System.Collections.Generic;
using System.Linq;

namespace Capstone.DAL.Repository
{
    public class Repository : IRepository
    {
        private readonly HelpDeskDbContext _context;

        public Repository(HelpDeskDbContext context)
        {
            _context = context;
        }

        // Authenticate user using username and password
        public bool Authenticate(User user)
        {
            var existingUser = _context.Users.FirstOrDefault(
                u => u.UserName == user.UserName &&
                     u.Password == user.Password);

            return existingUser != null;
        }

        // Close a service request
        public bool CloseRequest(int requestId)
        {
            var existingRequest = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == requestId);

            if (existingRequest != null)
            {
                // Assuming 2 is the status code for Closed
                existingRequest.ReqStatus = 2;

                _context.SaveChanges();

                return true;
            }

            return false;
        }

        // Delete a service request
        public bool DeleteRequest(int requestId)
        {
            var existingRequest = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == requestId);

            if (existingRequest != null)
            {
                _context.ServiceRequests.Remove(existingRequest);
                _context.SaveChanges();

                return true;
            }

            return false;
        }

        // Get request by ID
        public ServiceRequest GetRequestById(int requestId)
        {
            var service = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == requestId);

            return service;
        }

        // Get requests by username
        public List<ServiceRequest> GetRequestBySP(string userName)
        {
            return _context.ServiceRequests
                .Where(r => r.RaisedBy == userName)
                .ToList();
        }

        // Get user details
        public User GetUser(string userName)
        {
            var user = _context.Users
                .FirstOrDefault(u => u.UserName == userName);

            return user;
        }

        // Raise a new service request
        public int RaiseRequest(ServiceRequest newRequest)
        {
            newRequest.ReqStatus = 1;

            newRequest.Status = _context.Statuses
                .FirstOrDefault(s => s.StatusId == 1);


            _context.ServiceRequests.Add(newRequest);
            _context.SaveChanges();

            return newRequest.RequestId;
        }

        // Re-open a closed request
        public bool ReOpenRequest(ServiceRequest request)
        {
            var existingRequest = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == request.RequestId);

            if (existingRequest != null)
            {

                existingRequest.ReqStatus = 1;

                _context.SaveChanges();

                return true;
            }

            return false;
        }

        // Get all service requests
        public List<ServiceRequest> ViewRequests()
        {
            return _context.ServiceRequests.ToList();
        }

        // Get service requests raised by a particular user
        public List<ServiceRequest> ViewRequests(string userName)
        {
            return _context.ServiceRequests
                .Where(r => r.RaisedBy == userName)
                .ToList();
        }
    }
}