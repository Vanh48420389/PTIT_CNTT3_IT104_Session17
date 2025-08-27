import React,{useState} from 'react'

export default function Exercise01() {
    const [name, setName]= useState("Đoàn Việt Anh");
  return (
    <div>
      <p>Họ và tên : {name}</p>
    </div>
  )
}
