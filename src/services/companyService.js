const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const getCompanies = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/companies`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching companies:', error)
    throw new Error('Không thể tải danh sách công ty')
  }
}

// Mock data function (for development)
export const getMockCompanies = () => {
  return [
    { id: '1', name: 'Công ty TNHH ABC' },
    { id: '2', name: 'Công ty Cổ phần XYZ' },
    { id: '3', name: 'Doanh nghiệp tư nhân 123' },
    { id: '4', name: 'Công ty TNHH Thương mại DEF' },
    { id: '5', name: 'Tập đoàn Công nghiệp GHI' }
  ]
}