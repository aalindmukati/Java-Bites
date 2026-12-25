'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { submitReview } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Star, AlertCircle, Loader2 } from 'lucide-react';

const RATING_DESCRIPTIONS: Record<number, string> = {
  1: '1 star — Needs work',
  2: '2 stars — Fair',
  3: '3 stars — Good',
  4: '4 stars — Very good',
  5: '5 stars — Great',
};

export function ReviewForm({ vendorId, vendorSlug }: { vendorId: string; vendorSlug?: string }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeRating = hoverRating || rating;

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    const reviewerName = ((formData.get('reviewer_name') as string) || '').trim();
    const text = ((formData.get('review_text') as string) || '').trim();

    if (!reviewerName) {
      setError('Please enter your name.');
      return;
    }

    if (isNaN(rating) || rating < 1 || rating > 5) {
      setError('Please select a rating between 1 and 5 stars.');
      return;
    }

    if (text.length < 20) {
      setError(`Review must be at least 20 characters (currently ${text.length}).`);
      return;
    }

    if (text.length > 200) {
      setError('Review must be less than 200 characters.');
      return;
    }

    const lastSubmission = localStorage.getItem(`last_submission_${vendorId}`);
    if (lastSubmission) {
      const timeSinceLast = Date.now() - parseInt(lastSubmission, 10);
      if (timeSinceLast < 60000) {
        setError(`Please wait ${Math.ceil((60000 - timeSinceLast) / 1000)}s before posting another review.`);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      formData.set('rating', rating.toString());
      await submitReview(formData);
      localStorage.setItem(`last_submission_${vendorId}`, Date.now().toString());
      formRef.current?.reset();
      setReviewText('');
      setRating(5);
      setToastMessage('Review submitted. Thanks for sharing.');
      setTimeout(() => setToastMessage(null), 4000);
      router.refresh();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to submit review. Please try again.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-sm border border-foreground/20 bg-card p-5 sm:p-6">
      {toastMessage && (
        <div className="mb-5 flex items-center gap-2.5 rounded-sm border border-emerald-700/30 bg-emerald-500/10 p-3.5 text-sm font-medium text-emerald-800 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <form ref={formRef} action={handleSubmit} className="space-y-5">
        <input type="hidden" name="vendor_id" value={vendorId} />
        <input type="hidden" name="vendor_slug" value={vendorSlug || ''} />
        <input type="hidden" name="rating" value={rating} />

        {error && (
          <div className="flex items-center gap-2 rounded-sm border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="reviewer_name" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Your name
            </Label>
            <Input
              id="reviewer_name"
              name="reviewer_name"
              required
              placeholder="e.g. Rahul Sharma"
              className="h-11 rounded-sm border-foreground/30 bg-background text-sm"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Rating
            </Label>
            <div className="flex h-11 items-center gap-1">
              {[1, 2, 3, 4, 5].map((starVal) => {
                const isFilled = starVal <= activeRating;
                return (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setRating(starVal)}
                    onMouseEnter={() => setHoverRating(starVal)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="rounded-sm p-1.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label={`Rate ${starVal} star${starVal > 1 ? 's' : ''}`}
                  >
                    <Star
                      className={`h-5 w-5 transition-colors ${
                        isFilled
                          ? 'fill-primary text-primary'
                          : 'fill-transparent text-border hover:text-primary/50'
                      }`}
                    />
                  </button>
                );
              })}
              <span className="ml-2 hidden font-mono text-xs text-muted-foreground sm:inline">
                {RATING_DESCRIPTIONS[activeRating]}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="review_text" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Your review
            </Label>
            <span
              className={`font-mono text-xs tabular-nums ${
                reviewText.length > 200
                  ? 'font-semibold text-destructive'
                  : reviewText.length >= 20
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-muted-foreground'
              }`}
            >
              {reviewText.length} / 200 {reviewText.length < 20 ? '(min 20)' : ''}
            </span>
          </div>
          <Textarea
            id="review_text"
            name="review_text"
            required
            rows={3}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share what you ordered, taste, portion size, or wait time..."
            className="rounded-sm border-foreground/30 bg-background text-sm leading-relaxed placeholder:text-muted-foreground"
            disabled={isSubmitting}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting || reviewText.length < 20 || reviewText.length > 200}
          className="h-11 rounded-sm bg-foreground px-5 font-mono text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
            </>
          ) : (
            'Post review'
          )}
        </Button>
      </form>
    </div>
  );
}
