import React from 'react';

interface LegalOverlayProps {
  type: 'privacy' | 'terms';
  onClose: () => void;
}

const LegalOverlay: React.FC<LegalOverlayProps> = ({ type, onClose }) => {
  return (
    <div className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-[2.5rem] p-8 sm:p-12 relative border-white/10">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {type === 'privacy' ? (
          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-geist font-light mb-8">Privacy Policy</h2>
            <p className="text-white/60 mb-6 italic">Effective Date: December 27, 2026</p>
            <div className="space-y-8 text-white/70">
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">Information We Collect</h3>
                <p>We collect information that you provide directly to us when you use our services, including contact information and strategic inquiries. This is used solely to provide and improve our consulting excellence.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">How We Use Your Data</h3>
                <p>Your data is processed to generate strategic insights, manage our engagement, and ensure the security of our FormWiz and AI tools. We never sell your personal information to third parties.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">Your Project Files</h3>
                <p>We use the photos, recordings and documents you share only for your project. We delete them whenever you ask. To ask, email info@epiphanyunltd.com.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">Security</h3>
                <p>We implement industry-standard administrative, technical, and physical safeguards to protect the confidentiality and integrity of your information.</p>
              </section>
            </div>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-geist font-light mb-8">Terms of Service</h2>
            <p className="text-white/60 mb-6 italic">Last Updated: December 27, 2026</p>
            <div className="space-y-8 text-white/70">
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">1. Engagement</h3>
                <p>By accessing the Epiphany Unlimited platform, you agree to be bound by these terms. Our services are provided as strategic advice; final business implementation remains the responsibility of the client.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">2. Intellectual Property</h3>
                <p>Your story, photos, recordings and documents remain yours. For the finished pieces we make, your agreement states which option you chose:</p>
                <p className="mt-3"><strong>Use it.</strong> We keep our rights in the finished pieces and the editable files. Once you have paid in full, you may use the finished pieces to market your own business, in any channel, with no end date. For a book, this includes publishing and selling that book. You may not resell or transfer the pieces separately from your business. Websites and voice agents we host stay live while your monthly plan is active.</p>
                <p className="mt-3"><strong>Own it.</strong> Once you have paid in full, we transfer to you all the rights we hold in the finished pieces, along with the editable files. This does not include our Company Brain software, described next.</p>
                <p className="mt-3"><strong>Company Brain.</strong> A Company Brain runs on software we own, called Raven, which includes its search engine, scripts, skills, templates and guides. Raven stays ours under both options. Once you have paid in full, you may use your copy inside your own company. You may not resell it, share it outside your company or publish it. The information you give us is always yours, and we will provide it in a form you can take with you. If you chose Own it, you also own the setup we made for you, meaning the written process notes, folders, tags and test questions.</p>
                <p className="mt-3">If you end the monthly plan for a Company Brain, you may keep your copy and go on using it inside your company on these same terms. Updates, support and anything we host for you, such as a chat page or voice agent, will stop.</p>
                <p className="mt-3">We make some material with AI tools. Material generated by AI may not qualify for copyright protection, and we can transfer only the rights we hold. Fonts, music, software and other third-party items stay under their own licenses. Our methods, templates and general tools remain ours under both options.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold mb-2 uppercase tracking-widest text-xs">3. Limitation of Liability</h3>
                <p>Epiphany Unlimited shall not be liable for any consequential or indirect damages arising from the use of our consulting tools or generated strategies.</p>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LegalOverlay;