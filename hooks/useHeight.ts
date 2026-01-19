import { useEffect, useState } from "react";

export function useHeight(subtract: number = 0): {
  height: number;
  floor: number;
} {
  const [height, setHeight] = useState(0);
  const [floor, setFloor] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      const windowHeight = window.innerHeight;
      const remaining = windowHeight - subtract;
      const result = Math.max(0, remaining);
      const divided = Math.floor(result / 25);
      setHeight(result);
      setFloor(divided);
    };

    calculateHeight();

    window.addEventListener("resize", calculateHeight);

    return () => {
      window.removeEventListener("resize", calculateHeight);
    };
  }, [subtract]);

  return { height, floor };
}
