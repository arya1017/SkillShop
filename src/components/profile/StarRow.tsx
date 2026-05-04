type Props = { rating: number; max?: number };

export function StarRow({ rating, max = 5 }: Props) {
  const stars = Array.from({ length: max }, (_, i) => {
    const fill = rating >= i + 1 ? 1 : rating > i ? rating - i : 0;
    return { i, fill };
  });
  return (
    <span style={{ display: "inline-flex", gap: 2 }} aria-label={`${rating} stars`}>
      {stars.map(({ i, fill }) => (
        <span
          key={i}
          style={{
            width: 16,
            height: 16,
            background:
              fill >= 1
                ? "var(--color-accent)"
                : fill > 0
                  ? `linear-gradient(90deg, var(--color-accent) ${fill * 100}%, #e0e0e0 ${fill * 100}%)`
                  : "#e0e0e0",
            clipPath:
              "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          }}
        />
      ))}
    </span>
  );
}
