/**
 * Returns true when the selected option indices exactly match the correct set.
 * Order-independent; supports single- and multi-answer questions.
 */
export function isAnswerCorrect(
  correctIndices: readonly number[],
  selected: readonly number[],
): boolean {
  if (selected.length !== correctIndices.length) return false;
  const want = new Set(correctIndices);
  return selected.every((i) => want.has(i));
}

/** The DVSA multiple-choice pass mark: 43 out of 50. */
export const MOCK_TOTAL = 50;
export const MOCK_PASS_MARK = 43;
/** Real test allows 57 minutes for the multiple-choice section. */
export const MOCK_DURATION_MS = 57 * 60 * 1000;

export function isPass(score: number, passMark = MOCK_PASS_MARK): boolean {
  return score >= passMark;
}
