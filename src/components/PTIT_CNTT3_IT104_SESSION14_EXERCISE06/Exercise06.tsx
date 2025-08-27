import React,{useState} from 'react'

export default function Exercise06() {
    const [text, setText] = useState<string>("");

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setText(event.target.value);
    };
  return (
    <div>
        <input type="text" value={text} onChange={handleChange} />
        <p>Do dai chuoi : {text.length}</p>
      
    </div>
  )
}
