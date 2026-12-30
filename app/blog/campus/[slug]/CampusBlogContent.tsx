'use client';

import { useState } from 'react';
import { Clock, Calendar, Tag, MessageSquare, Send, Check, Loader2, ChevronUp, ChevronDown } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import KeepTogether from '@/components/KeepTogether';
import type { InlineCta } from '@/lib/blog-inline-cta';
import { quickAnswerFor } from '@/lib/blog/campus-quick-answer';

// ── Types ──────────────────────────────────────────────────────────────────
interface Post {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  author_name: string | null;
  cover_image_url: string | null;
  excerpt: string | null;
  published_at: string | null;
  created_at: string;
  tags?: string | null;
  read_time?: string | null;
}

interface SidePost {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  cover_image_url?: string | null;
  excerpt?: string | null;
  published_at: string | null;
  created_at: string;
}

interface CommentItem {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
}

interface TocItem {
  id: string;
  label: string;
}

interface Props {
  post: Post;
  processedContent: string;
  tocItems: TocItem[];
  readTime: number;
  wordCount: number;
  popularPosts: SidePost[];
  relatedPosts: SidePost[];
  initialComments: CommentItem[];
  /** Enquiry box inside the post (lib/blog-inline-cta.ts); null for every post not configured there. */
  inlineCta?: InlineCta | null;
  /**
   * Set when posts come from MyJKKN: a comment is then sent to the MyJKKN public
   * API (saved as pending, approved in MyJKKN) instead of this site's own table.
   */
  commentsVia?: { api: string; site: string };
  /** false hides the comment form (comments switched off for the post, or a draft preview). */
  commentFormOpen?: boolean;
}

// ── Helpers ────────────────────────────────────────────────────────────────
function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function parseTags(tags: string | null | undefined): string[] {
  if (!tags) return [];
  return tags.split(',').map((t) => t.trim()).filter(Boolean);
}

function getInitials(name: string | null): string {
  if (!name) return 'JE';
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function CampusBlogContent({
  post,
  processedContent,
  relatedPosts,
  initialComments,
  inlineCta = null,
  commentsVia,
  commentFormOpen = true,
}: Props) {
  const [comments] = useState<CommentItem[]>(initialComments);
  const [commentsOpen, setCommentsOpen] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);

  const tags = parseTags(post.tags);
  const quickAnswer = quickAnswerFor(post.slug, post.excerpt);
  const date = formatDate(post.published_at ?? post.created_at);
  const readMins = post.read_time
    ? post.read_time.replace(/[^0-9]/g, '') || '5'
    : '5';

  async function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) return;
    setSubmitting(true);
    if (commentsVia) {
      let failed: string | null = null;
      try {
        const res = await fetch(commentsVia.api, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            site: commentsVia.site,
            slug: post.slug,
            author_name: authorName.trim(),
            author_email: authorEmail.trim(),
            content: commentText.trim(),
          }),
        });
        if (res.status === 429) failed = 'Too many comments from this connection. Please try again later.';
        else if (!res.ok) failed = 'Failed to submit comment. Please try again.';
      } catch {
        failed = 'Failed to submit comment. Please try again.';
      }
      setCommentError(failed);
      if (failed) {
        setSubmitting(false);
        return;
      }
    } else {
      // Only this path needs the site's own database, so the page itself never waits for it.
      await createClient().from('blog_comments').insert({
        blog_id: post.id,
        author_name: authorName.trim(),
        author_email: authorEmail.trim(),
        content: commentText.trim(),
        status: 'pending',
        college_id: process.env.NEXT_PUBLIC_COLLEGE_ID!,
      });
    }
    setSubmitting(false);
    setSubmitted(true);
    setAuthorName('');
    setAuthorEmail('');
    setCommentText('');
  }

  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Title, writer and date on the pale green band */}
        <div className="border-b border-[#d9e4dc] bg-[#f3f9f5] px-4 sm:px-6">
        <div className="mx-auto max-w-[800px] py-9 sm:py-12 lg:py-14">

        {/* Category badge */}
        {post.category && (
          <span className="mb-4 inline-block rounded-full border border-[#bfd9ca] bg-white px-3 py-1 text-[13px] font-semibold text-[#0b6d41]">
            {post.category}
          </span>
        )}

        {/* Title */}
        <h1 className="text-[clamp(26px,7.2vw,34px)] font-semibold leading-[1.2] tracking-[-0.018em] text-[#032816] text-balance lg:text-[42px] lg:leading-[1.16]">
          <KeepTogether text={post.title} />
        </h1>

        {/* Meta row */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#46564d]">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#d4e9dd]">
              <span className="text-xs font-bold text-[#0b6d41]">
                {getInitials(post.author_name)}
              </span>
            </div>
            <span className="font-semibold text-[#032816]">{post.author_name ?? 'JKKN Team'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#0b6d41]" aria-hidden="true" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#0b6d41]" aria-hidden="true" />
            <span>{readMins} min read</span>
          </div>
        </div>

        </div>
        </div>

        <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-[800px] pb-12 pt-8 sm:pb-16 sm:pt-10">

        {/* Cover image */}
        {post.cover_image_url && (
          <div className="mb-8 aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-[#e4f3ea] sm:mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover_image_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Excerpt / Quick Answer */}
        {post.excerpt && (
          <div className="mb-8 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:mb-10 sm:p-6">
            <p className="mb-2 text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#0b6d41]">Quick Answer</p>
            {quickAnswer && (
              <h2 className="mb-2 text-[17px] font-semibold leading-snug text-[#032816] sm:text-lg">{quickAnswer.question}</h2>
            )}
            <p className="text-base leading-[1.65] text-[#46564d]">{post.excerpt}</p>
            {quickAnswer && (
              <p className="mt-2 text-sm italic text-[#5f6b66]">Also asked: {quickAnswer.voiceTanglish}</p>
            )}
          </div>
        )}

        {/* Blog content from rich text editor. A post listed in lib/blog-inline-cta.ts is cut before
            one of its <h2>s and the enquiry box sits in the gap; when the cut is unsafe the box goes
            after the post instead. Since 2026-11-05 every post gets the box (default: before its 2nd <h2>). */}
        {processedContent && inlineCta?.before && inlineCta.after ? (
          <>
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: inlineCta.before }}
            />
            <BlogEnquiryBox sourcePage={inlineCta.sourcePage} variant={inlineCta.variant} programmeKey={inlineCta.programmeKey} />
            <div
              className="blog-content mb-12"
              dangerouslySetInnerHTML={{ __html: inlineCta.after }}
            />
          </>
        ) : (
          processedContent && (
            <div
              className="blog-content mb-12"
              dangerouslySetInnerHTML={{ __html: processedContent }}
            />
          )
        )}
        {inlineCta && !(inlineCta.before && inlineCta.after) && (
          <BlogEnquiryBox sourcePage={inlineCta.sourcePage} variant={inlineCta.variant} programmeKey={inlineCta.programmeKey} />
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mb-12 flex flex-wrap items-center gap-2 border-t border-[#d9e4dc] pt-6">
            <Tag className="h-4 w-4 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
            {tags.map((tag) => (
              <span key={tag} className="rounded-full border border-[#d9e4dc] bg-[#f3f9f5] px-3 py-1 text-[13px] text-[#46564d]">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* ── Comments ──────────────────────────────────────────────────── */}
        <div className="mb-6">
          {/* Collapsible header card */}
          <button
            type="button"
            onClick={() => setCommentsOpen((o) => !o)}
            aria-expanded={commentsOpen}
            className="mb-3 flex w-full items-center gap-3 rounded-[14px] border border-[#d9e4dc] bg-white px-4 py-3.5 transition-colors hover:border-[#0b6d41] sm:px-5"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <MessageSquare className="h-5 w-5 text-[#0b6d41]" aria-hidden="true" />
            </div>
            <span className="flex-1 text-left text-lg font-semibold text-[#032816]">Comments</span>
            <span className="mr-1 rounded-full bg-[#e4f3ea] px-2.5 py-1 text-[13px] font-bold text-[#0b6d41]">
              {comments.length}
            </span>
            {commentsOpen
              ? <ChevronUp className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
              : <ChevronDown className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
            }
          </button>

          {/* Comment list / empty state */}
          {commentsOpen && (
            <>
              {comments.length === 0 ? (
                <div className="mb-3 rounded-[14px] bg-[#f3f9f5] px-5 py-6">
                  <p className="text-[15px] text-[#46564d]">No comments yet. Be the first to share your thoughts!</p>
                </div>
              ) : (
                <div className="space-y-3 mb-3">
                  {comments.map((c) => (
                    <div key={c.id} className="flex gap-3 rounded-[14px] border border-[#d9e4dc] bg-white px-4 py-4 sm:px-5">
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#d4e9dd]">
                        <span className="text-xs font-bold text-[#0b6d41]">
                          {c.author_name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-[#032816]">{c.author_name}</span>
                          <span className="text-[13px] text-[#5f6b66]">{formatDate(c.created_at)}</span>
                        </div>
                        <p className="text-[15px] leading-relaxed text-[#46564d]">{c.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* ── Leave a Comment ───────────────────────────────────────────── */}
        {!commentFormOpen ? null : submitted ? (
          <div role="status" className="flex items-center gap-3 rounded-[14px] border border-[#bfd9ca] bg-[#e4f3ea] px-5 py-4 text-[15px] font-medium text-[#0b6d41]">
            <Check className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            Your comment is awaiting moderation. Thank you!
          </div>
        ) : (
          <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
            <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#f3f9f5] px-4 py-4 sm:gap-4 sm:px-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <MessageSquare className="h-5 w-5 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Leave a Comment</h3>
                <p className="text-sm text-[#46564d]">Share your thoughts on this post</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-5 px-4 py-5 sm:px-6 sm:py-6">
              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-[#032816]">
                  Name <span className="text-red-700">*</span>
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full rounded-[10px] border border-[#9db3a6] bg-white px-4 py-3 text-base text-[#032816] placeholder:text-[#5f6b66] focus:border-[#0b6d41] focus:outline-none focus:ring-2 focus:ring-[#0b6d41]/25"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-[#032816]">
                  Email <span className="text-red-700">*</span>
                </label>
                <input
                  type="email"
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className="w-full rounded-[10px] border border-[#9db3a6] bg-white px-4 py-3 text-base text-[#032816] placeholder:text-[#5f6b66] focus:border-[#0b6d41] focus:outline-none focus:ring-2 focus:ring-[#0b6d41]/25"
                />
                <p className="mt-1.5 text-[13px] text-[#5f6b66]">Your email will not be published.</p>
              </div>

              <div>
                <label className="mb-1.5 block text-[15px] font-semibold text-[#032816]">
                  Comment <span className="text-red-700">*</span>
                </label>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write your comment here..."
                  rows={5}
                  required
                  className="w-full resize-y rounded-[10px] border border-[#9db3a6] bg-white px-4 py-3 text-base text-[#032816] placeholder:text-[#5f6b66] focus:border-[#0b6d41] focus:outline-none focus:ring-2 focus:ring-[#0b6d41]/25"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#e4f3ea] disabled:opacity-50"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Post Comment
                </button>
                {commentError && (
                  <p role="alert" className="mt-2.5 text-sm text-red-700">{commentError}</p>
                )}
                <p className="mt-2.5 text-[13px] text-[#5f6b66]">All comments are moderated and will appear after approval.</p>
              </div>
            </form>
          </div>
        )}

        </div>
        </div>

        {/* ── Related Posts ─────────────────────────────────────────────── */}
        {relatedPosts.length > 0 && (
          <div className="border-t border-[#d9e4dc] bg-[#f3f9f5] px-4 sm:px-6">
          <div className="mx-auto max-w-7xl py-12 sm:py-16">
            <h2 className="mb-6 text-[clamp(23px,6.4vw,26px)] font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] sm:mb-8 sm:text-[32px]">
              Related Posts
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {relatedPosts.map((rp) => (
                <a
                  key={rp.id}
                  href={`/blog/campus/${rp.slug}`}
                  className="flex flex-col overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white transition-colors hover:border-[#0b6d41]"
                >
                  {rp.cover_image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={rp.cover_image_url}
                      alt={rp.title}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    {rp.category && (
                      <span className="mb-2 block text-[13px] font-semibold text-[#0b6d41]">{rp.category}</span>
                    )}
                    <p className="text-[17px] font-semibold leading-snug text-[#032816] line-clamp-3">{rp.title}</p>
                    <span className="mt-auto block pt-3 text-sm text-[#5f6b66]">
                      {formatDate(rp.published_at ?? rp.created_at)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          </div>
        )}
      </main>

      <style>{`
        .blog-content { color: #46564d; font-size: 1rem; line-height: 1.75; overflow-wrap: break-word; }
        .blog-content > :first-child { margin-top: 0; }
        .blog-content h1 { font-size: 1.625rem; font-weight: 600; margin: 2.5rem 0 0.75rem; color: #032816; line-height: 1.25; letter-spacing: -0.014em; text-wrap: balance; }
        .blog-content h2 { font-size: 1.5rem; font-weight: 600; margin: 2.5rem 0 0.75rem; color: #032816; line-height: 1.28; letter-spacing: -0.014em; text-wrap: balance; }
        .blog-content h3 { font-size: 1.1875rem; font-weight: 600; margin: 1.75rem 0 0.5rem; color: #032816; line-height: 1.4; }
        .blog-content p { margin: 0.875rem 0; font-size: inherit; line-height: inherit; }
        .blog-content ul { list-style-type: disc; padding-left: 1.375rem; margin: 0.875rem 0; }
        .blog-content ol { list-style-type: decimal; padding-left: 1.375rem; margin: 0.875rem 0; }
        .blog-content li { margin: 0.5rem 0; line-height: 1.7; }
        .blog-content li::marker { color: #0b6d41; font-weight: 600; }
        .blog-content li > p { margin: 0; }
        .blog-content li > p + p { margin-top: 0.375rem; }
        .blog-content blockquote { padding: 1rem 1.25rem; color: #46564d; margin: 1.5rem 0; font-style: italic; background: #f3f9f5; border: 1px solid #d9e4dc; border-radius: 14px; }
        .blog-content blockquote > :first-child { margin-top: 0; }
        .blog-content blockquote > :last-child { margin-bottom: 0; }
        .blog-content code { background: #f3f9f5; border-radius: 4px; padding: 0.1em 0.4em; font-size: 0.9em; font-family: monospace; color: #032816; }
        .blog-content pre { background: #032816; color: #f3f9f5; border-radius: 14px; padding: 1.25rem; overflow-x: auto; margin: 1.5rem 0; }
        .blog-content pre code { background: none; color: inherit; padding: 0; }
        .blog-content hr { border: none; border-top: 1px solid #d9e4dc; margin: 2.25rem 0; }
        .blog-content mark { background: #fff0a8; border-radius: 2px; padding: 0 2px; }
        .blog-content a { color: #0b6d41; font-weight: 500; text-decoration: underline; text-underline-offset: 3px; }
        .blog-content a:hover { color: #032816; }
        .blog-content img { max-width: 100%; height: auto; border-radius: 14px; margin: 1.5rem 0; }
        .blog-content strong { font-weight: 600; color: #032816; }
        .blog-content a strong { color: inherit; }
        .blog-content em { font-style: italic; }
        /* Tables: one rounded box each. Under 640px a wide one becomes cards (.phone-cards in globals.css). */
        .blog-table { margin: 1.5rem 0; overflow-x: auto; background: #fff; border: 1px solid #d9e4dc; border-radius: 14px; }
        .blog-table table { width: 100%; border-collapse: collapse; font-size: 0.9375rem; line-height: 1.55; }
        .blog-table th, .blog-table td { padding: 0.75rem 1rem; text-align: left; vertical-align: top; }
        .blog-table thead th { background: #e4f3ea; font-size: 0.875rem; font-weight: 600; color: #032816; vertical-align: bottom; }
        .blog-table tbody tr { border-top: 1px solid #d9e4dc; }
        .blog-table tbody tr > :first-child { font-weight: 600; color: #032816; }
        .blog-table p { margin: 0; font-size: inherit; line-height: inherit; }
        .blog-table p + p { margin-top: 0.25rem; }
        @media (max-width: 639.98px) {
          .blog-table .phone-table { font-size: 0.875rem; }
          .blog-table .phone-table > * > tr > * { padding: 0.625rem 0.75rem; }
          .blog-table .phone-table > thead > tr > * { font-size: 0.8125rem; line-height: 1.4; }
          .blog-table .phone-cards > tbody > tr:first-child { border-top: 0; }
        }
        @media (min-width: 1024px) {
          .blog-content { font-size: 1.0625rem; }
          .blog-content h1, .blog-content h2 { font-size: 1.875rem; margin-top: 3rem; }
          .blog-content h3 { font-size: 1.3125rem; margin-top: 2rem; }
          /* Six columns or more: wider than the text, so that nothing scrolls sideways. */
          .blog-table-wide { width: min(100vw - 96px, 1120px); margin-left: 50%; transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
