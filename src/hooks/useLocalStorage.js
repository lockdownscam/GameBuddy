import { useState } from "react";
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });
  const update = (next) => {
    const result = next instanceof Function ? next(value) : next;
    setValue(result);
    localStorage.setItem(key, JSON.stringify(result));
  };
  return [value, update];
}
