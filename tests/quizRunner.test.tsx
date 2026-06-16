import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QuizRunner } from '../src/components/QuizRunner';
import { useProgress } from '../src/store/progress';
import type { Question } from '../src/lib/types';

const question: Question = {
  id: 'test-001',
  topicId: 'alertness',
  question: 'What colour is the sky on a clear day?',
  options: ['Green', 'Blue', 'Red', 'Purple'],
  correctIndices: [1],
  explanation: 'On a clear day the sky appears blue.',
  highwayCodeRefs: ['Rule 1'],
};

function renderRunner() {
  return render(
    <MemoryRouter>
      <QuizRunner questions={[question]} title="Test" />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useProgress.setState({ stats: {}, mocks: [], hazards: [] });
});

describe('QuizRunner', () => {
  it('gives feedback and records a correct answer', () => {
    renderRunner();
    fireEvent.click(screen.getByText('Blue'));
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));

    expect(screen.getByText('Correct')).toBeInTheDocument();
    expect(screen.getByText(/sky appears blue/i)).toBeInTheDocument();
    expect(useProgress.getState().stats['test-001'].correct).toBe(1);
  });

  it('marks a wrong answer as not quite and records it', () => {
    renderRunner();
    fireEvent.click(screen.getByText('Green'));
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));

    expect(screen.getByText('Not quite')).toBeInTheDocument();
    expect(useProgress.getState().stats['test-001'].incorrect).toBe(1);
  });

  it('reaches the results screen after the last question', () => {
    renderRunner();
    fireEvent.click(screen.getByText('Blue'));
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));
    fireEvent.click(screen.getByRole('button', { name: /see results/i }));

    expect(screen.getByText('Session complete')).toBeInTheDocument();
  });
});
