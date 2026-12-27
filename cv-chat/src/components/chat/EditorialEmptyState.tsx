import { cn } from '@/lib/utils';
import { chatMethodQuestion, workQuestions } from './starter-questions';

export function EditorialEmptyState({
  layout,
  onPick,
}: {
  layout: 'panel' | 'expanded';
  onPick: (prompt: string) => void;
}) {
  const expanded = layout === 'expanded';

  return (
    <div
      className={cn(
        'mx-auto flex w-full flex-col items-start gap-5 pt-8 text-left',
        expanded ? 'max-w-[640px] lg:pt-[8vh]' : 'max-w-sm'
      )}
    >
      <h3
        className={cn(
          'text-balance font-light leading-[1.05] tracking-[-0.045em] text-foreground',
          expanded ? 'text-[clamp(2rem,4vw,3rem)]' : 'text-[1.75rem]'
        )}
      >
        Ask about Miguel’s work
      </h3>
      <div className={cn('grid w-full gap-2', expanded && 'sm:grid-cols-2')}>
        {workQuestions.map((question) => (
          <button
            type="button"
            key={question}
            onClick={() => onPick(question)}
            className="min-h-12 cursor-pointer rounded-[var(--radius-md)] border border-border bg-background px-3.5 py-3 text-left text-sm font-medium leading-snug text-foreground transition-colors hover:border-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus-ring)]"
          >
            {question}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onPick(chatMethodQuestion)}
        className="inline-flex min-h-11 cursor-pointer items-center text-left text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus-ring)]"
      >
        {chatMethodQuestion}
      </button>
    </div>
  );
}
