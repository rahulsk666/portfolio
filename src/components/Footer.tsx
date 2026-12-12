import { appCopy } from "@/content/appCopy";
import { contactLinks, navLinks, socialLinks } from "@/content/siteData";
import { downloadResume } from "@/lib/downloadResume";

const Footer = () => {
  const copy = appCopy.footer;
  const currentYear = new Date().getFullYear();
  const email = contactLinks[0].content;

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">{appCopy.profile.name}</h2>
            <p className="text-gray-300 mb-6 max-w-md">{copy.tagline}</p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <link.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              {copy.quickLinksTitle}
            </h3>
            <ul className="space-y-2">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{copy.contactTitle}</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {email}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {copy.contactFormLabel}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={downloadResume}
                >
                  {copy.resumeLabel}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {currentYear} {appCopy.profile.name}. {copy.rights}{" "}
            {copy.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
