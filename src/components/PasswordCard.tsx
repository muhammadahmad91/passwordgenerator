"use client";

export default function PasswordCard({ password }: { password: string }) {
  return (
    <div className="card">
      {password ? password : "Click generate to create password"}
    </div>
  );
}