import axiosClient from '../api/axiosClient';

const jobService = {
  // Get all jobs with filters and pagination
  getJobs: async (params = {}) => {
    const response = await axiosClient.get('/jobs', { params });
    return response;
  },

  // Get job by ID
  getJobById: async (id) => {
    const response = await axiosClient.get(`/jobs/${id}`);
    return response;
  },

  // Create new job (employer only)
  createJob: async (jobData) => {
    const response = await axiosClient.post('/jobs', jobData);
    return response;
  },

  // Update job (employer only)
  updateJob: async (id, jobData) => {
    const response = await axiosClient.put(`/jobs/${id}`, jobData);
    return response;
  },

  // Delete job (employer only)
  deleteJob: async (id) => {
    const response = await axiosClient.delete(`/jobs/${id}`);
    return response;
  },

  // Get jobs posted by current employer
  getEmployerJobs: async () => {
    const response = await axiosClient.get('/jobs/employer');
    return response;
  },

  // Get job applications for a specific job (employer only)
  getJobApplications: async (jobId) => {
    const response = await axiosClient.get(`/jobs/${jobId}/applications`);
    return response;
  },

  // Apply to a job (job seeker only)
  applyToJob: async (jobId, applicationData = {}) => {
    const response = await axiosClient.post(`/jobs/${jobId}/apply`, applicationData);
    return response;
  },

  // Get jobs applied by current user (job seeker only)
  getAppliedJobs: async () => {
    const response = await axiosClient.get('/jobs/applied');
    return response;
  },

  // Save job for later (job seeker only)
  saveJob: async (jobId) => {
    const response = await axiosClient.post(`/jobs/${jobId}/save`);
    return response;
  },

  // Remove saved job (job seeker only)
  unsaveJob: async (jobId) => {
    const response = await axiosClient.delete(`/jobs/${jobId}/save`);
    return response;
  },

  // Get saved jobs (job seeker only)
  getSavedJobs: async () => {
    const response = await axiosClient.get('/jobs/saved');
    return response;
  },

  // Get employer statistics
  getEmployerStats: async () => {
    const response = await axiosClient.get('/jobs/employer/stats');
    return response;
  },

  // Search jobs
  searchJobs: async (searchParams) => {
    const response = await axiosClient.get('/jobs/search', { params: searchParams });
    return response;
  },

  // Get featured jobs
  getFeaturedJobs: async () => {
    const response = await axiosClient.get('/jobs/featured');
    return response;
  },

  // Get job categories
  getJobCategories: async () => {
    const response = await axiosClient.get('/jobs/categories');
    return response;
  },

  // Get job types
  getJobTypes: async () => {
    const response = await axiosClient.get('/jobs/types');
    return response;
  }
};

export { jobService };
