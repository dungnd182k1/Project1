export const validateForm = (queryValue, userNameValue, companyValue) => {
  if (!userNameValue.trim()) return 'Vui lòng nhập tên người tra cứu'
  if (!companyValue) return 'Vui lòng chọn công ty'
  if (!queryValue.trim()) return 'Vui lòng nhập số CCCD hoặc mã CIC'
  
  const query = queryValue.trim()
  const isCCCD = /^[0-9]{12}$/.test(query)
  const isCIC = /^[A-Za-z0-9\-]{4,20}$/.test(query)
  
  if (!isCCCD && !isCIC) return 'Số CCCD phải có 12 chữ số hoặc mã CIC phải từ 4-20 ký tự'
  return ''
}