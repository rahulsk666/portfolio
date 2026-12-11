import { Github, Linkedin, Mail } from "lucide-react";

const EMAIL = "rahulsunilkumar001@gmail.com";
const GITHUB = "https://github.com/rahulsk666";
const LINKEDIN = "https://linkedin.com/in/rahulskumar001";

const quickLinks = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Resume/resume.pdf";
    link.download = "resume.pdf"; // optional rename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Rahul S Kumar</h2>
            <p className="text-gray-300 mb-6 max-w-md">
              Full Stack Developer passionate about creating amazing web
              experiences and solving complex problems with elegant solutions.
            </p>
            <div className="flex space-x-4">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email Rahul S Kumar"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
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
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact Form
                </a>
              </li>
              <li>
                <button
                  className="text-gray-300 hover:text-white transition-colors"
                  onClick={handleDownload}
                >
                  Download Resume
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {currentYear} Rahul S Kumar. All rights reserved. Built with React
            &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
