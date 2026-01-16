import { useEffect, useState } from "react";

export function useHeight(subtract: number = 0): number {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      const windowHeight = window.innerHeight;
      const remaining = windowHeight - subtract;
      const result = Math.floor(Math.max(0, remaining) / 25);
      setHeight(result);
    };

    calculateHeight();

    window.addEventListener("resize", calculateHeight);

    return () => {
      window.removeEventListener("resize", calculateHeight);
    };
  }, [subtract]);

  return height;
}
