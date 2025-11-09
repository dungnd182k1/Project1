const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const searchCreditScore = async (searchParams) => {
  try {
    const response = await fetch(`${API_BASE_URL}/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(searchParams)
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error searching credit score:', error)
    throw new Error('Không thể tìm thấy thông tin tín dụng')
  }
}

export const submitFormData = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/submit-form`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userName: formData.userName,
        companyId: formData.companyId,
        companyName: formData.companyName,
        queryId: formData.query,
        creditScore: formData.score,
        factors: formData.factors,
        timestamp: new Date().toISOString()
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error submitting form:', error)
    throw new Error('Không thể gửi dữ liệu form')
  }
}

// Mock data function (for development)
export const getMockCreditScore = (searchParams, companies) => {
  const selectedCompanyData = companies.find(c => c.id === searchParams.companyId)
  return {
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
}