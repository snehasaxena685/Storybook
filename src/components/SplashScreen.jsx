import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png"; // Replace with your logo path

function SplashScreen({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onFinish, 500); // Wait for fade out animation
    }, 2000); // Splash screen duration in ms
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 bg-white flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      } z-50`}
    >
      <img src={logo} alt="Logo" className="w-40 h-40 animate-bounce" />
    </div>
  );
}

export default SplashScreen;
