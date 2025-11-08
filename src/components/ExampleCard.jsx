import React from 'react'

export default function ExampleCard({ title }) {
  return (
    <div style={{
      padding: 16,
      background: '#f0f0f0',
      borderRadius: 8,
      marginTop: 12
    }}>
      <strong>{title}</strong>
      <p>Example</p>
    </div>
  )
}