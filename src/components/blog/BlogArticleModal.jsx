import { useEffect } from "react";
import { X } from "lucide-react";

export default function BlogArticleModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-forest/70 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <article
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute right-4 top-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-cream/90 text-forest shadow-xs transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <X className="size-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-linen">
          <img
            src={article.image}
            alt={article.title}
            className="size-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-ochre">
            <span>{article.category}</span>
            <span aria-hidden="true" className="mx-2 text-bark">
              &middot;
            </span>
            <span className="text-bark">{article.date}</span>
            <span aria-hidden="true" className="mx-2 text-bark">
              &middot;
            </span>
            <span className="text-bark">{article.readTime}</span>
          </p>

          <h2
            id="blog-modal-title"
            className="mt-2.5 text-2xl font-extrabold leading-tight text-forest sm:text-3xl"
          >
            {article.title}
          </h2>

          <p className="mt-1.5 text-sm font-semibold text-bark">
            By {article.author}
          </p>

          <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 text-sm leading-relaxed text-forest/85 sm:text-base">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-forest px-6 py-2.5 text-sm font-bold text-cream transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Close Article
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
