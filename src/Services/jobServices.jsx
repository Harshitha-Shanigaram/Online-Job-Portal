import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:1601'
})

// Get all jobs
export const getAllJobs = () => {
  return API.get('/job')
}

// Search by location
export const getJobsByLocation = (location) => {
  return API.get('/job/location', {
    params: { location }
  })
}

// Search by job type
export const getJobsByType = (jobType) => {
  return API.get('/job/type', {
    params: { jobType }
  })
}

// Search by salary
export const getJobsBySalary = (min, max) => {
  return API.get('/job/salary', {
    params: { min, max }
  })
}