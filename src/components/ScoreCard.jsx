import React from 'react'
import '/workspaces/codespaces-blank/src/styles/ScoreCard.css'

export default function ScoreCard({ result }) {
  if (!result) return null

  // Sắp xếp factors theo điểm từ cao đến thấp
  const sortedFactors = result.factors.map((factor, index) => ({
    id: index + 1,
    detail: factor,
    points: result.factorPoints?.[index] || (index === 0 ? 45 : index === 1 ? 30 : -15) // Mock points if not provided
  })).sort((a, b) => Math.abs(b.points) - Math.abs(a.points))

  return (
    <div className="score-card">
      <div className="score-header">
        {/* ...existing code... */}
      </div>

      <div className="detail-section">
        <h3>Các yếu tố ảnh hưởng</h3>
        <div className="factors-table-container">
          <table className="factors-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Chi tiết yếu tố</th>
                <th>Điểm ảnh hưởng</th>
              </tr>
            </thead>
            <tbody>
              {sortedFactors.map((factor) => (
                <tr key={factor.id}>
                  <td>{factor.id}</td>
                  <td>{factor.detail}</td>
                  <td className={factor.points >= 0 ? 'positive-points' : 'negative-points'}>
                    {factor.points >= 0 ? `+${factor.points}` : factor.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="explanation-section">
        <h3>Đánh giá chi tiết</h3>
        <p className="explanation-text">
          Doanh nghiệp có tăng trưởng ổn định, với điểm số {result.score} thuộc nhóm {result.score >= 700 ? 'tốt' : 'cần cải thiện'}...
        </p>
      </div>

      <div className="counterfactual-section">
        <h3>Đề xuất cải thiện</h3>
        <p className="suggestion-text">
          "Nếu giảm chi phí hoạt động 10%, điểm tín dụng có thể tăng thêm 45 điểm."
        </p>
      </div>

      <div className="report-section">
        <button className="report-button">
          Tải báo cáo PDF
        </button>
      </div>
    </div>
  )
}