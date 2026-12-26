package com.spring.jobportal.service;

import java.util.List;

import com.spring.jobportal.model.Company;

//interface tells what to do--> Declaration
public interface CompanyService {
	
	//create Company
	Company createCompany(Company company);
	
	//getAllCompanies
	List<Company> getAllCompanies();
	
	//getComapanyById
	Company getCompanyById(Long company_Id);
	
	//update company
	Company updateCompany(Company company, Long company_Id);
	
	//delete company
	void deleteCompany(Long company_Id);
	
	

}
