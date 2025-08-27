import React, { useState } from 'react'

export default function Exercise03() {
  const [color, setColor] = useState('black')

  const handleClick = () => {
    setColor('red')
  }

  return (
    <div>
      <p style={{ color }}> văn bản.</p>
      <button onClick={handleClick}>Thay đổi màu chữ</button>
    </div>
  )
}