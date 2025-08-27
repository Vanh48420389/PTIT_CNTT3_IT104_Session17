// ...existing code...
import React, { useState } from "react";

type CheckboxProps = {
  label: string;
  value: string;
  checked: boolean;
  onChange: (value: string, checked: boolean) => void;
};

function Checkbox({ label, value, checked, onChange }: CheckboxProps) {
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(value, e.target.checked)}
        />{" "}
        {label}
      </label>
    </div>
  );
}

export default function Exercise08() {
  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];
  const [selected, setSelected] = useState<string[]>([]);

  const handleChange = (value: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };

  return (
    <div>
      <h3>Sở thích: {JSON.stringify(selected)}</h3>

      {options.map((opt) => (
        <Checkbox
          key={opt}
          label={opt}
          value={opt}
          checked={selected.includes(opt)}
          onChange={handleChange}
        />
      ))}
    </div>
  );
}
