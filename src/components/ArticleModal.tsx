import { X } from 'lucide-react';
import type { JournalArticle } from '../types/store';

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <article
        className="bg-white rounded-2xl border border-[#EAEAEA] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EAEAEA]">
          <div className="flex items-center gap-2 text-xs text-[#174D2C] font-medium">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="p-1.5 -mr-1.5 -mt-1.5 rounded-lg text-[#202020]/60 hover:text-[#202020] hover:bg-[#F6F6F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2
          id="article-modal-title"
          className="font-display text-2xl sm:text-3xl font-semibold text-[#202020] leading-tight mt-5"
          style={{ textWrap: 'balance' }}
        >
          {article.title}
        </h2>

        <p className="text-xs text-[#202020]/65 mt-2.5">
          By <span className="font-semibold text-[#202020]">{article.author}</span> ·{' '}
          {article.authorRole}
        </p>

        <div className="mt-6 space-y-4 text-sm sm:text-base text-[#202020]/80 leading-relaxed">
          {article.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-[#EAEAEA] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#174D2C] text-white text-xs font-semibold cursor-pointer"
          >
            Back to Storefront
          </button>
        </div>
      </article>
    </div>
  );
}
