import React from 'react'
import '/workspaces/codespaces-blank/src/styles/SearchForm.css'

export default function SearchForm({ 
  userName,
  setUserName, 
  companies,
  selectedCompany,
  setSelectedCompany,
  query,
  setQuery,
  loading,
  onSubmit
}) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <div className="form-row">
        <input
          className="input-field"
          placeholder="Tên người tra cứu"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <select 
          className="company-select"
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
        >
          <option value="">-- Chọn công ty --</option>
          {companies.map(company => (
            <option key={company.id} value={company.id}>
              {company.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <input
          className="input-field"
          placeholder="Nhập số CCCD (12 số) hoặc mã CIC"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button 
          type="submit" 
          className="submit-button" 
          disabled={loading}
        >
          {loading ? 'Đang xử lý...' : 'Tìm kiếm'}
        </button>
      </div>
    </form>
  )
}