"use client";

function getStrength(password: string) {
  if (!password) return 0;

  let strength = 0;
  if (password.length > 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  return strength;
}

export default function StrengthMeter({ password }: { password: string }) {
  const strength = getStrength(password);

  const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];

  return (
    <div>
      <div className="meter">
        <div
          className="meter-fill"
          style={{
            width: `${(strength / 4) * 100}%`,
            background: colors[strength - 1] || "#334155"
          }}
        />
      </div>

      <p>
        Strength:{" "}
        {strength === 0
          ? "N/A"
          : strength === 1
          ? "Weak"
          : strength === 2
          ? "Medium"
          : strength === 3
          ? "Strong"
          : "Very Strong"}
      </p>
    </div>
  );
}