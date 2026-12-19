import Link from "next/link";
export function Brand() {
  return (
    <Link className="brand" href="/">
      <svg
        width="43"
        height="29"
        viewBox="0 0 44 30"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 15H2a10 10 0 1 0 4-8M22 15h20a10 10 0 1 1-4-8"
          stroke="currentColor"
          strokeWidth="4"
          className="brand-mark"
        />
      </svg>
      <span>
        <strong>GeeksforGeeks</strong>
        <small>Campus Body · MIET</small>
      </span>
    </Link>
  );
}
