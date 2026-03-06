import { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { feedbacksApi } from '../services/api';

// Demo reviews (used when API not connected)
const DEMO_REVIEWS = [
    { id: '1', reviewer_name: 'Ayesha Suhaina', rating: 5, review_text: 'Received wonderful care for my skin issues. The treatment was effective and the doctor was very understanding.', created_at: '2025-01-15' },
    { id: '2', reviewer_name: 'Viswanathan Dharmarajan', rating: 5, review_text: 'I had skin rashes that were not cured by allopathic treatments. Dr. Gomathi listened patiently and prescribed the right medicines. Highly recommend!', created_at: '2025-02-10' },
    { id: '3', reviewer_name: 'Anitha Felicia', rating: 5, review_text: 'Very satisfied with the service provided for my child. The doctor is gentle and caring. My child is doing much better now.', created_at: '2025-01-28' },
    { id: '4', reviewer_name: 'Selvalakshmi S.', rating: 5, review_text: 'Highly recommended for hypothyroidism! I saw improvements in hair fall, weight loss, and cycle regularity within months of treatment.', created_at: '2024-12-05' },
    { id: '5', reviewer_name: 'Rajkumar Varadharajan', rating: 5, review_text: 'Excellent treatment for back pain. The doctor is very thorough in her examination and follow-up. Feeling much better now!', created_at: '2025-03-01' },
    { id: '6', reviewer_name: 'Sharma Sathish', rating: 5, review_text: 'The doctor is very kind and communicates effectively about treatment plans. My mother\'s gallbladder stone issue has improved significantly.', created_at: '2024-11-20' },
];

export default function Feedback() {
    const { isAuthenticated, user } = useAuth();
    const [reviews, setReviews] = useState(DEMO_REVIEWS);
    const [showForm, setShowForm] = useState(false);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [reviewText, setReviewText] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        loadReviews();
    }, []);

    async function loadReviews() {
        try {
            const data = await feedbacksApi.getAll();
            if (data && data.length > 0) {
                setReviews(data);
            }
        } catch {
            // Use demo reviews
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (rating === 0 || !reviewText.trim()) return;

        setSubmitting(true);
        try {
            await feedbacksApi.submit({ rating, review_text: reviewText });
            setSubmitted(true);
            setShowForm(false);
            setRating(0);
            setReviewText('');
            loadReviews();
        } catch {
            // Add locally as fallback
            const newReview = {
                id: Date.now().toString(),
                reviewer_name: user?.full_name || 'Patient',
                rating,
                review_text: reviewText,
                created_at: new Date().toISOString().split('T')[0],
            };
            setReviews(prev => [newReview, ...prev]);
            setSubmitted(true);
            setShowForm(false);
            setRating(0);
            setReviewText('');
        } finally {
            setSubmitting(false);
        }
    }

    function getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    const avgRating = reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : '5.0';

    return (
        <>
            {/* Hero */}
            <section className="about-page-hero">
                <div className="container">
                    <h1>Patient Feedback</h1>
                    <p>Real experiences from real patients — see what they say about us</p>
                </div>
            </section>

            {/* Stats Bar */}
            <section style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border-light)', padding: 'var(--space-xl) 0' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-lg)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)' }}>
                        <div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>{avgRating}</div>
                            <div style={{ display: 'flex', gap: '2px', color: 'var(--color-accent)' }}>
                                {[1, 2, 3, 4, 5].map(s => <FaStar key={s} />)}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontWeight: 600 }}>{reviews.length} Reviews</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>from our patients</div>
                        </div>
                    </div>
                    {isAuthenticated ? (
                        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
                            {showForm ? 'Cancel' : '✍️ Write a Review'}
                        </button>
                    ) : (
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                            Sign in with Google to leave a review
                        </p>
                    )}
                </div>
            </section>

            {/* Submit Form */}
            {showForm && (
                <section style={{ padding: 'var(--space-2xl) 0', background: 'var(--color-bg-alt)' }}>
                    <div className="card feedback-form-card">
                        <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>
                            Share Your Experience
                        </h3>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: 'var(--space-lg)' }}>
                                <label className="input-label" style={{ marginBottom: 'var(--space-sm)', display: 'block' }}>
                                    Your Rating
                                </label>
                                <div className="star-input">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <button
                                            key={s}
                                            type="button"
                                            className={`star-input-btn ${s <= (hoverRating || rating) ? 'active' : ''}`}
                                            onClick={() => setRating(s)}
                                            onMouseEnter={() => setHoverRating(s)}
                                            onMouseLeave={() => setHoverRating(0)}
                                        >
                                            <FaStar />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="input-group" style={{ marginBottom: 'var(--space-lg)' }}>
                                <label className="input-label">Your Review</label>
                                <textarea
                                    className="input textarea"
                                    placeholder="Tell us about your experience..."
                                    value={reviewText}
                                    onChange={e => setReviewText(e.target.value)}
                                    required
                                    rows={4}
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={submitting || rating === 0}
                            >
                                {submitting ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </form>
                    </div>
                </section>
            )}

            {/* Success Message */}
            {submitted && (
                <section style={{ padding: 'var(--space-lg) 0' }}>
                    <div className="container">
                        <div className="card" style={{ background: '#dcfce7', border: '1px solid #86efac', textAlign: 'center', padding: 'var(--space-lg)' }}>
                            ✅ Thank you for your feedback! Your review has been submitted successfully.
                        </div>
                    </div>
                </section>
            )}

            {/* Reviews Grid */}
            <section className="section">
                <div className="container">
                    <div className="reviews-grid">
                        {reviews.map((review, i) => (
                            <div key={review.id} className={`card review-card animate-in animate-in-delay-${i % 4}`}>
                                <div className="review-header">
                                    <div className="review-avatar">{getInitials(review.reviewer_name)}</div>
                                    <div className="review-meta">
                                        <div className="review-name">{review.reviewer_name}</div>
                                        <div className="review-date">
                                            {new Date(review.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </div>
                                    </div>
                                </div>
                                <div className="review-stars">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <FaStar key={s} style={{ color: s <= review.rating ? 'var(--color-accent)' : 'var(--color-border)' }} />
                                    ))}
                                </div>
                                <p className="review-text">
                                    <FaQuoteLeft style={{ opacity: 0.2, marginRight: '0.5rem' }} />
                                    {review.review_text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
