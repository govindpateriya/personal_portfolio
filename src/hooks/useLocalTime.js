import { useEffect, useState } from 'react';

const format = (timeZone) =>
  new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }).format(new Date());

/** Current time in the given IANA time zone, refreshed every 15s. */
export const useLocalTime = (timeZone) => {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 15000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
};
