import React,{useState} from 'react'

export default function Exercise05() {
    const [value, setValue] = useState<string>("");

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    };
  return (
    <div>
        <input type="text" value={value} onChange={handleChange} />
        <p> {value}</p>
      
    </div>
  )
}
