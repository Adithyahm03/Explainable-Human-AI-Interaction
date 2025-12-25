import React from "react";

interface InputProps {
  value: string | undefined | null;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const Input = (props: InputProps) => {
  return (
    <input
      className={`w-full text-white text-sm bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 py-2 px-6 rounded-lg outline-none border-2 border-transparent focus:border-white focus:ring-2 focus:ring-pink-400 transition-all duration-300 shadow-lg ${props.className}`}
      style={{ backgroundClip: 'padding-box', backgroundColor: 'rgba(30, 41, 59, 0.85)' }}
      placeholder={props.placeholder}
      type="text"
      value={props.value || ""}
      onChange={(e) => props.onChange(e.target.value)}
    />
  );
};
