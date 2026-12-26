package com.spring.jobportal.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.spring.jobportal.model.Company;
import com.spring.jobportal.repository.CompanyRepo;

// implementing Business logic
@Service
public class CompanyServiceImpl implements CompanyService {

    @Autowired
    CompanyRepo companyRepo;

    @Override
    public Company createCompany(Company company) {
        return companyRepo.save(company);
    }

    @Override
    public List<Company> getAllCompanies() {
        return companyRepo.findAll();
    }

    @Override
    public Company getCompanyById(Long company_Id) {
        return companyRepo.findById(company_Id)
                .orElseThrow(() -> new RuntimeException("Company not found: " + company_Id));
    }

    @Override
    public Company updateCompany(Company company, Long company_Id) {
        company.setCompany_Id(company_Id);
        return companyRepo.save(company);
    }

    @Override
    public void deleteCompany(Long company_Id) {
        companyRepo.deleteById(company_Id);
    }

}