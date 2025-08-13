type OperatorType = "+" | "-" | "*" | "/" | "=";
type TokenKind = "number" | "operator" | "answer";
type TokenValue = number | OperatorType | "?";
type TokenStatus = "neutral" | "correct" | "incorrect";

interface MathTokenProps {
  kind: TokenKind;
  value: TokenValue;
  status?: TokenStatus;
}

export default function MathToken({
  kind,
  value,
  status = "neutral",
}: MathTokenProps) {
  const paletteMap: Record<TokenStatus | TokenKind, string> = {
    correct: "text-green-500",
    incorrect: "text-red-500",
    operator: "text-blue-500",
    answer: "text-orange-500",
    number: "text-orange-500",
    neutral: "text-orange-500",
  };

  const palette = status !== "neutral" ? paletteMap[status] : paletteMap[kind];

  const baseStyles =
    kind === "operator"
      ? "text-7xl font-bold text-center py-4 select-none"
      : "text-8xl font-extrabold text-center py-6 select-none";

  return <span className={`${baseStyles} ${palette}`}>{value}</span>;
}
