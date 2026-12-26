package com.spring.jobportal.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.spring.jobportal.model.Company;
import com.spring.jobportal.model.Job;
import com.spring.jobportal.repository.CompanyRepo;
import com.spring.jobportal.repository.JobRepo;

@Service
public  class JobServiceImpl implements JobService{
	
	@Autowired
    JobRepo jobRepo;
	
	@Autowired
	CompanyRepo companyRepo;

	@Override
	public Job createjob(Long company_Id, Job job) {
	    Company company = companyRepo.findById(company_Id)
	            .orElseThrow(() -> new RuntimeException("Company not found: " + company_Id));
	    job.setCompany(company);
	    return jobRepo.save(job);
	}
	@Override
	public List<Job> getAllJobs() {
		return jobRepo.findAll();
	}

	@Override
	public Job getJobById(Long jobId) {
		return jobRepo.findById(jobId)
	            .orElseThrow(() -> new RuntimeException("Job not found: " + jobId));
	}

	@Override
	public List<Job> getJobsByCompanyId(Long company_Id) {
	    return jobRepo.findByCompanyId(company_Id);
	}

	@Override
	public Job updateJob(Job job, Long jobId) {
	    job.setJobId(jobId);
	    return jobRepo.save(job);
	}

	@Override
	public void deleteJob(Long jobId) {
		jobRepo.deleteById(jobId);
	}
	


	@Override
	public List<Job> searchByLocation(String location) {
		return jobRepo.findByCompanyLocationIgnoreCase(location);
	}

	@Override
	public List<Job> searchByJobType(String jobType) {
		return jobRepo.findByJobTypeIgnoreCase(jobType);
	}

	@Override
	public List<Job> searchBySalaryRange(Double min, Double max) {
		return jobRepo.findBySalaryBetween(min, max);
	}

}

