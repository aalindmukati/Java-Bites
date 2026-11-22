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
  1: '1 star - Needs Improvement',
  2: '2 stars - Fair',
  3: '3 stars - Good',
  4: '4 stars - Very Good',
  5: '5 stars - Excellent! Loved it',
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

    // Client-side validation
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

    // Rate limiting check (60s)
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
      setToastMessage('Thank you! Your food court review has been submitted.');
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
    <div className="relative rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="mb-5 p-3.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-xl flex items-center gap-2.5 text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <form 
        ref={formRef}
        action={handleSubmit}
        className="space-y-5"
      >
        <input type="hidden" name="vendor_id" value={vendorId} />
        <input type="hidden" name="vendor_slug" value={vendorSlug || ''} />
        <input type="hidden" name="rating" value={rating} />
        
        {error && (
          <div className="p-3 text-sm bg-destructive/10 border border-destructive/20 text-destructive-foreground dark:text-red-300 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Reviewer Name */}
          <div className="space-y-1.5">
            <Label htmlFor="reviewer_name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Your Name
            </Label>
            <Input 
              id="reviewer_name" 
              name="reviewer_name" 
              required 
              placeholder="e.g. Rahul Sharma" 
              className="h-11 bg-background border-border rounded-xl text-sm" 
              disabled={isSubmitting}
            />
          </div>

          {/* Interactive Star Rating */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Food & Service Rating
            </Label>
            <div className="flex items-center gap-1.5 h-11">
              {[1, 2, 3, 4, 5].map((starVal) => {
                const isFilled = starVal <= activeRating;
                return (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setRating(starVal)}
                    onMouseEnter={() => setHoverRating(starVal)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 rounded-md transition-transform hover:scale-115 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label={`Rate ${starVal} star${starVal > 1 ? 's' : ''}`}
                  >
                    <Star 
                      className={`w-6 h-6 transition-colors ${
                        isFilled 
                          ? 'fill-amber-400 text-amber-400' 
                          : 'text-border fill-transparent hover:text-amber-400/50'
                      }`} 
                    />
                  </button>
                );
              })}
              <span className="ml-2 text-xs font-medium text-muted-foreground hidden sm:inline">
                {RATING_DESCRIPTIONS[activeRating]}
              </span>
            </div>
          </div>
        </div>

        {/* Review Text Area */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <Label htmlFor="review_text" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Your Food Review
            </Label>
            <span 
              className={`text-xs tabular-nums font-mono ${
                reviewText.length > 200 
                  ? 'text-red-400 font-bold' 
                  : reviewText.length >= 20 
                    ? 'text-emerald-500 font-medium' 
                    : 'text-muted-foreground'
              }`}
            >
              {reviewText.length} / 200 chars {reviewText.length < 20 ? `(min 20)` : ''}
            </span>
          </div>
          <Textarea 
            id="review_text" 
            name="review_text" 
            required 
            rows={3}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share your experience (taste, quantity, pricing, preparation time)..." 
            className="bg-background border-border rounded-xl text-sm leading-relaxed placeholder:text-muted-foreground/70" 
            disabled={isSubmitting}
          />
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting || reviewText.length < 20 || reviewText.length > 200}
          className="h-11 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
            </>
          ) : (
            'Post Student Review'
          )}
        </Button>
      </form>
    </div>
  );
}
