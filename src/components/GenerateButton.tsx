"use client";

export default function GenerateButton({
  onClick
}: {
  onClick: () => void;
}) {
  return (
    <button className="button" onClick={onClick}>
      Generate Password
    </button>
  );
}