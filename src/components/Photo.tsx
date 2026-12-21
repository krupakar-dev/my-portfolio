import { useState } from "react";
import { profile } from "../data";

export default function Photo({ className = "" }: { className?: string }) {
  const [missing, setMissing] = useState(false);
  return missing ? (
    <div role="img" aria-label={profile.name} className={`grid place-items-center bg-violet font-display text-8xl font-bold text-white ${className}`}>
      {profile.name[0]}
    </div>
  ) : (
    <img src={profile.photo} alt={profile.name} onError={() => setMissing(true)} className={`object-cover ${className}`} />
  );
}
