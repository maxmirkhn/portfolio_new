import { useEffect, useState } from "react";
import { profile } from "../../data/profile";

const fmt = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: profile.timezone,
});

/** Live clock in the owner's timezone. */
export default function LocalTime({ className = "" }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span className={className}>{fmt.format(now).toUpperCase()} IST</span>;
}
