import Link from "next/link";
import type { Review } from "@/lib/site";
import { OrnamentIcon } from "@/components/ornament-icon";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card">
      <OrnamentIcon name="lurie" />
      <blockquote>{review.excerpt}</blockquote>
      <div className="review-meta">
        <div>
          <strong>{review.reviewerName}</strong>
          <span>{review.date}</span>
          <small>{review.excursionTitle}</small>
        </div>
        <Link className="review-source-link" href={review.sourceUrl} target="_blank" rel="noreferrer">
          Полный отзыв
        </Link>
      </div>
    </article>
  );
}
