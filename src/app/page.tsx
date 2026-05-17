"use client";

import { useState } from "react";
import PasswordCard from "@/components/PasswordCard";
import GenerateButton from "@/components/GenerateButton";
import StrengthMeter from "@/components/StrengthMeter";

function generatePassword(length = 12) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let password = "";

  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  return password;
}

export default function Page() {
  const [password, setPassword] = useState("");

  const handleGenerate = () => {
    const newPass = generatePassword(14);
    setPassword(newPass);
  };

  return (
    <main className="container">
      <h1 className="title">AI Password Generator 🔐</h1>

      <PasswordCard password={password} />

      <StrengthMeter password={password} />

      <GenerateButton onClick={handleGenerate} />
    </main>
  );
}