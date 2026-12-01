import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import type { JournalArticle } from '../types/store';

interface JournalAndContactSectionProps {
  articles: JournalArticle[];
  onSelectArticle: (article: JournalArticle) => void;
  onClaimWelcomeOffer: () => void;
}

export function JournalAndContactSection({
  articles,
  onSelectArticle,
  onClaimWelcomeOffer,
}: JournalAndContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Material Swatch Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Design Journal / Blog Section */}
      <section id="blog" className="py-16 sm:py-20 bg-[#F6F6F4] border-t border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#174D2C] mb-1.5">Design Journal</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#202020] tracking-tight">
                Notes on Materials &amp; Spatial Living
              </h2>
            </div>
            <p className="text-sm text-[#202020]/65 max-w-md">
              Practical architectural guides from our timber engineers, textile directors, and lighting curators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-[#EAEAEA] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Bespoke Architectural Editorial Graphic Header */}
                  <div className="h-44 px-6 py-5 bg-[#EAEAEA]/45 border-b border-[#EAEAEA] flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between text-xs text-[#202020]/60">
                      <span>{article.category}</span>
                      <span className="tabular-nums">0{idx + 1}</span>
                    </div>

                    {/* Minimal Geometric Material Swatch Study */}
                    <div className="flex items-end gap-3">
                      <div
                        className="w-16 h-16 rounded-lg border border-black/10"
                        style={{ backgroundColor: article.accentPalette[0] }}
                      />
                      <div
                        className="w-12 h-12 rounded-lg border border-black/10"
                        style={{ backgroundColor: article.accentPalette[1] }}
                      />
                      <div
                        className="w-9 h-9 rounded-full border border-black/10"
                        style={{ backgroundColor: article.accentPalette[2] }}
                      />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#202020]/55 mb-2.5">
                      <span>{article.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#202020] leading-snug mb-2.5">
                      {article.title}
                    </h3>

                    <p className="text-sm text-[#202020]/70 leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#EAEAEA]/60 mt-auto">
                  <span className="text-xs font-medium text-[#202020]/70">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174D2C] hover:text-[#123B24] cursor-pointer py-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us & First-Order Welcome Offer */}
      <section id="contact" className="py-16 sm:py-20 bg-white border-t border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Studio Info & 25% Off Invitation */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#174D2C] mb-1.5">Contact Us</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#202020] tracking-tight">
                  Studio Concierge &amp; Trade Desk
                </h2>
                <p className="text-sm text-[#202020]/70 leading-relaxed mt-3">
                  Need timber sample blocks, custom upholstery dimensions, or trade pricing for an
                  upcoming residential project? Our architectural specialists respond within one
                  business day.
                </p>
              </div>

              <div className="space-y-3 text-sm text-[#202020]/85 pt-2">
                <a
                  href="tel:+123456789"
                  className="flex items-center gap-3 hover:text-[#174D2C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#174D2C] shrink-0" />
                  <span className="tabular-nums">+123-456-789 (Mon–Sat, 9am–6pm)</span>
                </a>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#174D2C] shrink-0" />
                  <span>concierge@fixyourhome.studio</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#174D2C] shrink-0" />
                  <span>420 Mercer Architectural Row, New York, NY</span>
                </div>
              </div>

              {/* 25% First Order Invitation Card */}
              <div className="p-6 rounded-xl bg-[#123B24] text-white">
                <p className="text-xs font-semibold text-[#F7C843] mb-1">First-Order Privilege</p>
                <h3 className="font-display text-lg font-semibold">
                  Sign up and receive 25% off your first order
                </h3>
                <p className="text-xs text-white/80 mt-2 leading-relaxed">
                  Create a studio member account to unlock code{' '}
                  <span className="font-semibold text-[#F7C843]">WELCOME25</span> and complimentary
                  timber swatch kits.
                </p>
                <button
                  type="button"
                  onClick={onClaimWelcomeOffer}
                  className="mt-4 bg-[#F7C843] hover:bg-[#e8b832] text-[#202020] font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Claim 25% Off Now
                </button>
              </div>
            </div>

            {/* Right: Working Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-xl bg-[#F6F6F4] border border-[#EAEAEA]">
                {submitted ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#174D2C] text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#202020]">
                      Inquiry Received
                    </h3>
                    <p className="text-sm text-[#202020]/70 max-w-md mx-auto">
                      Thank you. A furniture specialist will reply with material details and
                      lead-time scheduling within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 text-xs font-semibold text-[#174D2C] underline underline-offset-4 cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#202020] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Clara Jensen"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#202020] focus:outline-none focus:border-[#174D2C]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#202020] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="clara@studio.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#202020] focus:outline-none focus:border-[#174D2C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#202020] mb-1.5"
                      >
                        Consultation Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#202020] focus:outline-none focus:border-[#174D2C]"
                      >
                        <option>Material Swatch Request</option>
                        <option>Custom Upholstery or Sizing</option>
                        <option>White-Glove Delivery Scheduling</option>
                        <option>Trade &amp; Interior Architect Account</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#202020] mb-1.5"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your room dimensions, preferred timber or fabric finishes, or timeline..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#EAEAEA] text-sm text-[#202020] focus:outline-none focus:border-[#174D2C]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-[#174D2C] hover:bg-[#123B24] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors cursor-pointer"
                    >
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
