export default function ContactUsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-12 py-16 md:py-24">
      <div className="text-center mb-12">
        <p className="text-xs font-bold tracking-[0.3em] text-amber-700 uppercase mb-3">Get In Touch</p>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-gray-500 leading-relaxed">
          Have a question or want to collaborate? We&apos;d love to hear from you.
        </p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
            <input
              type="text"
              className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              placeholder="Your first name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
            <input
              type="text"
              className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              placeholder="Your last name"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
          <input
            type="email"
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gray-500 transition-colors"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone (optional)</label>
          <input
            type="tel"
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gray-500 transition-colors"
            placeholder="+880 ..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
          <textarea
            rows={5}
            className="w-full border border-gray-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gray-500 transition-colors resize-none"
            placeholder="How can we help you?"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 bg-gray-900 text-white text-sm font-medium tracking-wider hover:bg-gray-700 transition-colors rounded-sm"
        >
          Send Message
        </button>
      </form>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
        {[
          { label: "Facebook", value: "beniboonon", href: "https://www.facebook.com/beniboonon" },
          { label: "Instagram", value: "@beniboonon", href: "https://instagram.com/beniboonon" },
          { label: "LinkedIn", value: "beni-boonon", href: "https://bd.linkedin.com/company/beni-boonon" },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center group"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase mb-1">{s.label}</p>
            <p className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{s.value}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
