import React, { useState, useEffect } from 'react'
import SearchForm from '/workspaces/codespaces-blank/src/components/SearchForm.jsx'
import SearchResult from '/workspaces/codespaces-blank/src/components/SearchResult.jsx'
import ScoreCard from '/workspaces/codespaces-blank/src/components/ScoreCard.jsx'
import { validateForm } from '/workspaces/codespaces-blank/src/Utils/validation'
import { getCompanies, getMockCompanies } from '/workspaces/codespaces-blank/src/services/companyService.js'
import { searchCreditScore, submitFormData, getMockCreditScore } from '/workspaces/codespaces-blank/src/services/CreditScoreService.js'
import '/workspaces/codespaces-blank/src/styles/index.css'

// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const API_ENDPOINTS = {
  COMPANIES: `${API_BASE_URL}/companies`,
  SEARCH: `${API_BASE_URL}/search`,
  CREDIT_SCORE: `${API_BASE_URL}/credit-score`
}

// API utility function
const fetchAPI = async (endpoint, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      // Add any authentication headers here
      // 'Authorization': `Bearer ${token}`
    }
  }

  try {
    const response = await fetch(endpoint, {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers
      }
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

export default function HomePage() {
  // State management
  const [query, setQuery] = useState('')
  const [userName, setUserName] = useState('')
  const [companies, setCompanies] = useState([])
  const [selectedCompany, setSelectedCompany] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  // Fetch companies list
  const fetchCompanies = async () => {
    try {
      setLoading(true)
      // Using mock data for development
      const data = getMockCompanies()
      // For production:
      // const data = await getCompanies()
      setCompanies(data)
    } catch (err) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }

  const searchCreditScore = async (searchParams) => {
    try {
        // Tạm thời dùng mock data
        const selectedCompanyData = companies.find(c => c.id === searchParams.companyId)
        const mockResult = {
          id: searchParams.query,
          name: selectedCompanyData?.name || 'Không xác định',
          score: 745,
          queriedBy: searchParams.userName,
          factors: [
            'Doanh thu tăng trưởng ổn định',
            'Tỷ lệ nợ xấu thấp',
            'Lịch sử tín dụng tốt'
          ]
        }
        return mockResult
        // Khi có API thật, mở comment đoạn dưới
        // const data = await fetchAPI(API_ENDPOINTS.SEARCH, {
        //   method: 'POST',
        //   body: JSON.stringify(searchParams)
        // })
        // return data
      } catch (error) {
        throw new Error('Không thể tìm thấy thông tin tín dụng')
      }
  }

  // Load companies on mount
  useEffect(() => {
    fetchCompanies()
  }, [])

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const validationError = validateForm(query, userName, selectedCompany)
    if (validationError) {
      setError(validationError)
      setResult(null)
      return
    }

    setError('')
    setLoading(true)
    setResult(null)

    try {
      const searchParams = {
        query: query.trim(),
        userName,
        companyId: selectedCompany
      }

      // Using mock data for development
      const creditScoreData = getMockCreditScore(searchParams, companies)
      // For production:
      // const creditScoreData = await searchCreditScore(searchParams)
      
      setResult(creditScoreData)

      // Submit form data
      await submitFormData({
        ...creditScoreData,
        companyId: selectedCompany
      })
    } catch (err) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }

  // Error handling
  const handleError = (error) => {
    console.error('Error:', error)
    setError(error.message || 'Đã xảy ra lỗi. Vui lòng thử lại.')
    setLoading(false)
  }

  // Reset form
  const handleReset = () => {
    setQuery('')
    setUserName('')
    setSelectedCompany('')
    setError('')
    setResult(null)
  }

  return (
    <div className="credit-score-container">
      <SearchForm
        userName={userName}
        setUserName={setUserName}
        companies={companies}
        selectedCompany={selectedCompany}
        setSelectedCompany={setSelectedCompany}
        query={query}
        setQuery={setQuery}
        loading={loading}
        onSubmit={handleSubmit}
        onReset={handleReset}
      />
      
      {error && (
        <div className="form-error">
          <p>{error}</p>
          <button onClick={() => setError('')}>Đóng</button>
        </div>
      )}

      {result && (
        <>
          <SearchResult result={result} />
          <ScoreCard result={result} />
        </>
      )}
    </div>
  )
}