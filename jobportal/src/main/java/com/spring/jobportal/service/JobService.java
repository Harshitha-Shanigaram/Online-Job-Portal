package com.spring.jobportal.service;

import java.util.List;

import com.spring.jobportal.model.Job;

//interface tells what to do --> Declaration
public interface JobService {
	
	//create job
	Job createjob(Long company_Id, Job job);
	
	//get All Jobs 
	List<Job> getAllJobs();
	
	//get Job By Id
	Job getJobById(Long jobId);
	
	//get Job By CompanyId
	List<Job> getJobsByCompanyId(Long company_Id);
	
	
	//update job
	Job updateJob(Job job ,Long jobId );
	
	
	//delete job
	void deleteJob(Long jobId);

    List<Job> searchByLocation(String location);
    List<Job> searchByJobType(String jobType);
    List<Job> searchBySalaryRange(Double min, Double max);
}
