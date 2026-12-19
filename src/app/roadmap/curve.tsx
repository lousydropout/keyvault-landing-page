// Real-valued illustration only. No cryptographic data enters the graph.
type Props = {
  total: number;
  required: number;
  missing: number[];
  toggle: (index: number) => void;
};
export default function Curve({ total, required, missing, toggle }: Props) {
  const indices = Array.from({ length: total }, (_, i) => i);
  const known = indices.filter((i) => !missing.includes(i)).map((i) => i + 1);
  const degree = required - 1;
  const solved = known.length >= required;
  // A Chebyshev polynomial keeps every example bounded across the plotted interval.
  function value(x: number, offset = 0) {
    const t = (2 * x) / total - 1;
    let a = 1,
      b = t;
    for (let i = 2; i <= degree; i++) [a, b] = [b, 2 * t * b - a];
    // This perturbation vanishes at every visible point and equals offset at x=0.
    // Use it only when the number of known points is below the threshold.
    return 50 + 20 * b + known.reduce((v, k) => v * (1 - x / k), offset);
  }
  const X = (x: number) => 52 + (364 * x) / total;
  const Y = (y: number) => 230 - 2.1 * y;
  const offsets = solved ? [0] : [-18, 0, 18];
  const path = (offset: number) =>
    Array.from({ length: total * 48 + 1 }, (_, i) => {
      const x = i / 48;
      return (
        (i ? "L" : "M") + X(x).toFixed(2) + " " + Y(value(x, offset)).toFixed(2)
      );
    }).join(" ");
  const note = solved
    ? "Only one curve fits. Its value at x = 0 is " +
      value(0) +
      ", our fictional secret."
    : "Several curves fit. At x = 0 these examples give " +
      offsets.map((o) => value(0, o)).join(", ") +
      ". The available points cannot tell us which value to use.";
  return (
    <div className="my-6 border-y border-[var(--line)] py-5">
      <h3 className="text-white font-semibold">
        Why are {required} points enough?
      </h3>
      <p>
        Each white point represents one share. The secret is where the curve
        crosses the left axis at x = 0, marked in gold. Toggle the numbered
        shares to see which{" "}
        {required === 2
          ? "straight lines"
          : required === 3
            ? "parabolas"
            : "polynomial curves"}{" "}
        can pass through every available point.
      </p>
      <svg
        role="img"
        aria-label={note}
        viewBox="0 0 452 264"
        className="w-full bg-[#0c0d17] rounded-xl"
      >
        <defs>
          <clipPath id="plot">
            <rect x="52" y="12" width="365" height="218" />
          </clipPath>
        </defs>
        {[20, 40, 60, 80].map((y) => (
          <path key={y} d={"M52 " + Y(y) + "H420"} stroke="#323346" />
        ))}
        <path d="M52 12V230H430" stroke="#999aae" fill="none" />
        <g clipPath="url(#plot)">
          {offsets.map((o) => (
            <path
              key={o}
              d={path(o)}
              stroke={solved ? "#6ce5c2" : "#b9aaff"}
              strokeWidth="2.7"
              fill="none"
            />
          ))}
        </g>
        {offsets.map((o) => (
          <g key={o}>
            <circle cx={52} cy={Y(value(0, o))} r="6" fill="#ffca85" />
            <text
              x="39"
              y={Y(value(0, o)) + 6}
              fontSize="18"
              fill="#ffca85"
              textAnchor="end"
            >
              {value(0, o)}
            </text>
          </g>
        ))}
        {[0, ...indices.map((i) => i + 1)].map((x) => (
          <g key={x}>
            {x > 0 && known.includes(x) && (
              <>
                <line
                  x1={X(x)}
                  x2={X(x)}
                  y1={Y(value(x))}
                  y2={230}
                  stroke="#9c9cb6"
                  strokeDasharray="4 5"
                />
                <circle
                  cx={X(x)}
                  cy={Y(value(x))}
                  r="7"
                  stroke="#0c0d17"
                  strokeWidth="2"
                  fill="#fff"
                />
              </>
            )}
            <text
              x={X(x)}
              y="252"
              fontSize="18"
              textAnchor="middle"
              fill={x ? "#dddaf5" : "#ffca85"}
            >
              {x}
            </text>
          </g>
        ))}
      </svg>
      <div
        role="group"
        aria-label="Available points"
        className="my-3 flex gap-2 flex-wrap"
      >
        {indices.map((i) => (
          <button
            type="button"
            key={i}
            aria-label={"Share " + (i + 1)}
            aria-pressed={!missing.includes(i)}
            className="min-w-11 min-h-11 rounded-xl border border-[#8986a2] aria-pressed:bg-[var(--iris)] aria-pressed:text-black"
            onClick={() => toggle(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <p role="status">
        {known.length} of {required} required points available. {note}
      </p>
      <details>
        <summary>How does the math work?</summary>
        <p>
          For a threshold of {required}, choose a polynomial of degree at most{" "}
          {degree}. Its constant term is the secret. Any {required} distinct x
          values and their matching y values determine that polynomial. With
          fewer points you can change the intercept and still pass through every
          known point.
        </p>
        <p>
          This drawing uses ordinary numbers. Real Shamir sharing uses random
          coefficients and arithmetic in a finite field. The smooth curves and
          sample numbers only illustrate the idea. See{" "}
          <a href="https://courses.csail.mit.edu/6.857/2018/files/L09-shamir.pdf">
            Adi Shamir’s original paper (PDF)
          </a>
          .
        </p>
      </details>
    </div>
  );
}
