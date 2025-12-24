// const Footer = () => {
//     return (
//         <footer className="bg-white border-t">
//             <div className="py-10 mx-auto">
//                 <p className="text-xs text-center text-black">
//                     &copy; 2023 FakeStoreName, Inc. All rights reserved.
//                 </p>
//             </div>
//         </footer>
//     )
// }

// export default Footer;
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-16 bg-gradient-to-t from-[var(--lm-bg)] via-white to-white border-t border-[var(--lm-primary-soft)]">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand text */}
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-[var(--lm-text)]">
              Little Monsters
            </p>
            <p className="text-xs text-[var(--lm-text)]/70 mt-1">
              Making every trip more fun for tiny explorers.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--lm-text)]/70 uppercase tracking-[0.2em]">
              Follow us
            </span>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--lm-primary)] text-white hover:bg-[var(--lm-accent)] shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              aria-label="Little Monsters on Instagram"
            >
              {/* Simple Instagram glyph */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-6 border-t border-[var(--lm-primary-soft)] pt-4">
          <p className="text-[10px] md:text-xs text-center text-[var(--lm-text)]/60">
            © {new Date().getFullYear()} Little Monsters. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
