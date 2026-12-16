import { theme } from "../app/lib";

type OrnamentProps = {
  className?: string;
};

export const CornerOrnament = ({ className = "" }: OrnamentProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 100 100"
    fill="none"
    className={`pointer-events-none absolute ${theme.ornament} ${className}`}
  >
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 93C9 55 18 21 55 10c13-4 30-2 34 8 4 9-3 17-11 15-6-2-8-9-3-12 3-2 7 0 6 3" strokeWidth="1.5" />
      <path d="M12 86C15 53 24 26 56 15c12-4 25-2 28 5 3 6-1 10-6 9-3-1-4-4-2-6M17 76C21 52 30 31 57 20c9-4 19-2 21 2" strokeWidth="0.8" />
      <path d="M7 93C45 91 79 82 90 45c4-13 2-30-8-34-9-4-17 3-15 11 2 6 9 8 12 3 2-3 0-7-3-6" strokeWidth="1.5" />
      <path d="M14 88c33-3 60-12 71-44 4-12 2-25-5-28-6-3-10 1-9 6 1 3 4 4 6 2M24 83c24-4 45-13 56-40 4-9 2-19-2-21" strokeWidth="0.8" />
      <path d="M23 77c5-18 17-31 34-35M25 72c6-14 16-23 27-27M28 66c6-9 13-15 20-18" strokeWidth="0.8" />
    </g>
  </svg>
);

export const CelestialDivider = ({ className = "" }: OrnamentProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 220 50"
    fill="none"
    className={`pointer-events-none ${theme.ornament} ${className}`}
  >
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 25c25 0 34-15 54-15 15 0 22 9 18 17-3 7-13 7-16 2-3-4 0-8 4-7 3 0 4 3 2 5M213 25c-25 0-34-15-54-15-15 0-22 9-18 17 3 7 13 7 16 2 3-4 0-8-4-7-3 0-4 3-2 5" strokeWidth="1.4" />
      <path d="M17 28c21-2 28-13 44-13 11 0 16 6 13 11-2 3-6 3-8 1M203 28c-21-2-28-13-44-13-11 0-16 6-13 11 2 3 6 3 8 1" strokeWidth="0.8" />
      <path d="M31 31c16-3 22-10 32-10M189 31c-16-3-22-10-32-10M83 25h13m28 0h13M110 13c6 4 9 8 9 12s-3 8-9 12c-6-4-9-8-9-12s3-8 9-12Z" strokeWidth="1" />
      <path d="M106 25c0-3 3-5 5-4 3 1 3 5 0 6-2 1-4 0-4-2" strokeWidth="0.8" />
    </g>
  </svg>
);

export const InkSpiral = ({ className = "" }: OrnamentProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 220 160"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 22c28 2 44 14 62 37 19 24 32 52 59 59 27 7 54-5 56-26 3-23-18-41-39-39-17 1-28 15-24 29 3 13 17 19 26 13 8-4 8-13 2-17-5-4-10-1-10 3 0 3 3 4 5 3" strokeWidth="1.7" />
      <path d="M9 22q1 3 3 6c25 3 39 15 55 36 18 24 34 53 63 60 31 7 60-7 63-31 3-27-21-48-46-46-21 1-35 18-30 36 4 16 21 24 33 17 11-6 11-19 3-24-7-5-15-1-15 5" strokeWidth="0.9" />
      <path d="M9 22q4 7 8 13c21 4 34 16 48 35 19 25 37 53 65 59 34 8 66-8 69-35 3-30-23-54-52-52-25 2-41 22-36 42 5 19 25 29 40 21 13-7 15-23 4-30" strokeWidth="0.8" />
      <path d="M9 22q7 12 14 21c17 5 28 16 41 33 19 25 39 52 66 58 38 8 71-10 75-39 3-33-25-60-58-58-6 0-11 2-15 5" strokeWidth="0.8" />
      <path d="M29 52c14 6 24 17 34 31 12 16 22 29 35 38M35 61c11 6 19 16 28 28 8 11 17 21 27 28M42 70c9 6 15 14 22 23" strokeWidth="0.8" />
      <path d="M15 130c3-12 15-18 25-15 9 3 14 13 10 21-3 7-11 9-16 5-4-3-4-8-1-11 3-2 6-1 7 2M20 126c4-6 12-9 18-7 7 2 10 9 8 15-2 5-7 6-10 4" strokeWidth="0.9" />
      <path d="M176 24c4-9 14-12 21-8 7 4 9 12 5 18-3 5-10 5-13 1-3-3-2-7 1-8 2-2 5 0 5 2M181 22c4-4 10-4 14-1 4 3 5 8 2 11-2 2-5 2-7 0" strokeWidth="0.9" />
      <path d="m75 34 6 6m-2-11 6 6m-22 65 6 8m2-12 6 8m113 12-5 5m10-1-5 5" strokeWidth="0.8" />
    </g>
  </svg>
);

export const InkWhorl = ({ className = "" }: OrnamentProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 200 200"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M31 155C16 134 14 102 27 76c14-30 47-49 79-46 33 2 60 26 64 54 4 27-13 53-38 59-22 5-44-6-48-25-4-17 7-33 22-35 13-2 25 7 24 18-1 9-9 15-16 12-6-2-7-9-3-12 3-3 7-2 8 1" strokeWidth="1.6" />
      <path d="M38 151c-13-19-15-46-4-70 13-27 43-44 72-41 29 2 52 22 55 47 4 23-11 46-31 51-18 4-36-5-39-21-3-13 5-26 17-27 9-1 17 5 17 12-1 6-6 9-10 7" strokeWidth="0.9" />
      <path d="M46 146c-11-17-12-40-3-61 11-23 37-37 62-35 25 2 45 19 47 40 3 19-9 37-25 41-14 3-28-4-30-16-2-10 4-19 13-20 7-1 12 3 12 8" strokeWidth="0.8" />
      <path d="M54 141c-9-15-9-34-2-52 10-19 31-31 53-29 21 2 37 15 39 32 2 15-7 29-19 32-10 3-20-3-21-11-2-7 3-12 9-12M63 136c-7-13-6-29 0-43 8-15 24-24 41-23 17 1 29 11 31 23 1 10-5 19-13 21" strokeWidth="0.8" />
      <path d="M31 155c17 18 42 29 67 29 32 0 63-16 77-41M39 154c16 15 36 23 59 23 27 0 53-13 67-33M48 154c15 11 32 17 50 17 22 0 44-10 57-26" strokeWidth="0.9" />
      <path d="M28 68c8-20 27-34 47-38M25 61c9-19 26-31 43-36M143 34c17 8 29 22 35 38M151 30c15 8 27 20 34 34" strokeWidth="0.8" />
      <path d="M149 163c5-8 14-10 20-6 6 4 6 11 2 15-3 3-8 2-9-1-2-3 1-6 4-5M155 161c4-2 9-1 11 2 2 3 1 6-1 7" strokeWidth="0.9" />
    </g>
  </svg>
);
