import React from 'react'
import '/workspaces/codespaces-blank/src/styles/SearchResult.css'

export default function SearchResult({ result }) {
  if (!result) return null

  const getScoreLabel = (score) => {
    if (score >= 700) return 'Tốt'
    if (score >= 500) return 'Trung bình'
    return 'Cần cải thiện'
  }

  const getScoreClass = (score) => {
    if (score >= 700) return 'good-score'
    return 'bad-score'
  }

  const getStatusClass = (score) => {
    if (score >= 700) return 'status-good'
    return 'status-bad'
  }
  
  return (
    <div className="search-result">
      <div className="result-container">
        <div className="result-info">
          <h3>Kết quả tra cứu</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Người tra cứu:</label>
              <span>{result.queriedBy}</span>
            </div>
            <div className="info-item">
              <label>ID:</label>
              <span>{result.id}</span>
            </div>
            <div className="info-item">
              <label>Tên công ty:</label>
              <span>{result.name}</span>
            </div>
          </div>
        </div>

        <div className="score-display">
          <div className="score-label">Điểm tín dụng</div>
          <div className={`score-value ${getScoreClass(result.score)}`}>
            <span className="score-number">{result.score}</span>
            <span className="score-max">/1000</span>
          </div>
          <div className="score-range">
            <span className={`score-status ${getStatusClass(result.score)}`}>
              {getScoreLabel(result.score)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}