import React, { useState } from "react";

export default function Exercise05() {
  const [isVisible, setIsVisible] = useState(true);

  const toggleTitle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggleTitle}>
        {isVisible ? "Ẩn tiêu đề" : "Hiện tiêu đề"}
      </button>

      {isVisible && <h2>Đây là tiêu đề</h2>}
    </div>
  );
}
