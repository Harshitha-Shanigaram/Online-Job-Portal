package com.spring.jobportal.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.spring.jobportal.model.Job;
import com.spring.jobportal.service.JobService;

@RestController
@RequestMapping("/job")
@CrossOrigin(origins = "http://localhost:5173")
public class JobController {

    @Autowired
    JobService jobService;

    @PostMapping("/company/{companyId}")
    public Job createJob(@PathVariable Long companyId,
                         @RequestBody Job job) {
        return jobService.createjob(companyId, job);
    }

    @GetMapping
    public List<Job> getAllJobs() {
        return jobService.getAllJobs();
    }

    @GetMapping("/{jobId}")
    public Job getJobById(@PathVariable Long jobId) {
        return jobService.getJobById(jobId);
    }

    @GetMapping("/company/{companyId}")
    public List<Job> getJobsByCompanyId(@PathVariable Long companyId) {
        return jobService.getJobsByCompanyId(companyId);
    }

    @PutMapping("/{jobId}")
    public Job updateJob(@PathVariable Long jobId,
                         @RequestBody Job job) {
        return jobService.updateJob(job, jobId);
    }

    @DeleteMapping("/{jobId}")
    public void deleteJob(@PathVariable Long jobId) {
        jobService.deleteJob(jobId);
    }

    @GetMapping("/location")
    public List<Job> searchByLocation(@RequestParam String location) {
        return jobService.searchByLocation(location);
    }

    @GetMapping("/type")
    public List<Job> searchByJobType(@RequestParam String jobType) {
        return jobService.searchByJobType(jobType);
    }

    @GetMapping("/salary")
    public List<Job> searchBySalaryRange(@RequestParam Double min,
                                         @RequestParam Double max) {
        return jobService.searchBySalaryRange(min, max);
    }
}