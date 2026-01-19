import { ClipLoader } from "react-spinners";

export default function Spinner() {
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-5998">
      <ClipLoader
        size={50}
        color={"#7dc384"}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
}
