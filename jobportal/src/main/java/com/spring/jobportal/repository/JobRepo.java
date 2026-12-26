package com.spring.jobportal.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.spring.jobportal.model.Job;

@Repository
public interface JobRepo extends JpaRepository<Job, Long> {

    @Query("SELECT j FROM Job j WHERE j.company.company_Id = :companyId")
    List<Job> findByCompanyId(@Param("companyId") Long companyId);

    @Query("SELECT j FROM Job j WHERE LOWER(j.company.location) = LOWER(:location)")
    List<Job> findByCompanyLocationIgnoreCase(@Param("location") String location);

    List<Job> findByJobTypeIgnoreCase(String jobType);

    List<Job> findBySalaryBetween(Double minSalary, Double maxSalary);
}