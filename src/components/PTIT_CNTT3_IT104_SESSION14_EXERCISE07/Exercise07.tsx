import React, { useState } from 'react'

type SelectProps = {
  options: string[]
  value: string
  onChange: (v: string) => void
}

function Select({ options, value, onChange, }: SelectProps) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      <option value="">--Chon thanh pho--</option>
      {options.map(opt => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  )
}

export default function Exercise07() {
  const cities = ['Hà Nội', 'Hà Nam', 'Ninh Bình', 'Thanh Hóa', 'Nghệ An']
  const [selectedCity, setSelectedCity] = useState<string>('')

  return (
    <div>
      <label>
        Thành phố:&nbsp;
        <Select options={cities} value={selectedCity} onChange={setSelectedCity} />
      </label>

      <div>
        {selectedCity ? <p>Thành phố: {selectedCity}</p> : <p>-- Chưa chọn thành phố --</p>}
      </div>
    </div>
  )
}