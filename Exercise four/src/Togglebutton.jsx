import React, { useState } from "react";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>
      <button onClick={handleToggle}>
        {isOn ? "ON" : "OFF"}
      </button>

      <p>
        The button is {isOn ? "OFF" : "ON"}
      </p>
    </div>
  );
};

export default ToggleButton;