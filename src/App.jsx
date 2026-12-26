import './App.css'
import { useState, useEffect, useRef } from 'react'
import {
  getAllJobs,
  getJobsByLocation,
  getJobsByType,
  getJobsBySalary
} from './Services/jobServices'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('')
  const [minSalary, setMinSalary] = useState('')
  const [maxSalary, setMaxSalary] = useState('')
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const jobsRef = useRef(null)

  useEffect(() => {
    getAllJobs()
      .then((response) => {
        setJobs(response.data)
      })
      .catch((error) => {
        console.error('Error fetching jobs:', error)
        setError('Unable to load jobs. Please try again.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const handleSearch = async () => {
    try {
      setLoading(true)
      setError('')

      let response

      if (location.trim()) {
        response = await getJobsByLocation(location.trim())
      } else if (jobType) {
        response = await getJobsByType(jobType)
      } else if (minSalary || maxSalary) {
        response = await getJobsBySalary(
          minSalary || 0,
          maxSalary || 999999999
        )
      } else {
        response = await getAllJobs()
      }

      setJobs(response.data)

      setTimeout(() => {
        jobsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }, 100)

    } catch (error) {
      console.error('Search error:', error)
      setError('Unable to search jobs.')
    } finally {
      setLoading(false)
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const keyword = searchTerm.trim().toLowerCase()

    const matchesTitle =
      (job.jobTitle || '').toLowerCase().includes(keyword)

    const matchesCompany =
      (job.company?.company_Name || '').toLowerCase().includes(keyword)

    return matchesTitle || matchesCompany
  })

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2>JobPortal</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Find Jobs</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button type="button" onClick={() => setShowLogin(true)}>
            Login</button>
          <button type="button" className="register-btn"
          onClick={() => setShowRegister(true)}>Register</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <h1>Find Your Dream Job Today</h1>
        <p>
          Discover opportunities that match your skills and ambitions.
        </p>

        {/* Search Section */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search job title or company"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>

          <input
            type="number"
            placeholder="Minimum salary"
            value={minSalary}
            onChange={(e) => setMinSalary(e.target.value)}
          />

          <input
            type="number"
            placeholder="Maximum salary"
            value={maxSalary}
            onChange={(e) => setMaxSalary(e.target.value)}
          />

          <button type="button" onClick={handleSearch}>
            Search Jobs
          </button>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-jobs" id="jobs" ref={jobsRef}>
        <h2>Featured Jobs</h2>

        {loading && <p>Loading jobs...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && filteredJobs.length === 0 && (
          <p>No jobs found.</p>
        )}

        <div className="job-list">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job.jobId}>
              <h3>{job.jobTitle}</h3>

              <p>{job.company?.company_Name}</p>

              <p>
                📍 {job.company?.location || 'Location not specified'}
              </p>

              <p>💼 {job.jobType}</p>

              <p>💰 Salary: ₹{job.salary != null ? 
              Number(job.salary).toLocaleString('en-IN'): 'Not specified'}</p>

              <p>{job.description}</p>

              <button
                type="button"
                className="apply-btn"
                onClick={() =>
                  alert(`Applied Successfully for ${job.jobTitle}!`)
                }
              >
                Apply Now 
              </button>
            </div>
          ))}
        </div>
      </section>
      
      {/* Login Popup */}
      {showLogin && (
        <div className="login-overlay">
          <div className="login-box">
            <button className="close-btn"
            onClick={() => setShowLogin(false)}>×
            </button>
            
            <h2>Welcome Back!</h2>
            <p>Login to your account</p>
            
            <form onSubmit={(e) => {
              e.preventDefault() 
              alert ('Login Successful!') 
              setShowLogin(false) }}>
                
                <input type="email"
                placeholder="Enter your email" required>
                </input>
                
                <input type="password" 
                placeholder="Enter your password" required>
                </input>
                
                <button type="submit" className="login-submit">
                  Login
                </button>
            </form>
          </div>
        </div>
      )}
      
      {/* Register Popup */}
      
      {showRegister && (
        <div className="login-overlay">
          <div className="login-box">
            
            <button className="close-btn"
            onClick={() => setShowRegister(false)}>×
            </button>
            
            <h2>Create Account</h2>
            <p>Register to find your dream job</p>
            
            <form
            onSubmit={(e) => {
              e.preventDefault()
              alert('Registration Successful!')
              setShowRegister(false) }}>
                
                <input type="text" 
                placeholder="Enter your full name" required>
                </input>
                
                <input type="email"
                placeholder="Enter your email" required>
                </input>
                
                <input type="password"
                placeholder="Create password"
                minLength="6" required></input>
                
                <button type="submit" className="login-submit">
                  Register
                </button>
            </form>

          </div>
        </div>
      )}

      {/* About Section */}
      <center id="about" className="featured-jobs">
        <h2>About</h2>
        <p>
          JobPortal helps candidates discover job opportunities
          and connect with companies.
        </p>
      </center>
    </>
  )
}

export default App;