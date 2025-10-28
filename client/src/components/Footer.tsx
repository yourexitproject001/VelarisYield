import { Twitter, Github, MessageCircle, Send } from "lucide-react";
import logoImage from "@assets/favicon-logo_1760538242290.png";

export function Footer() {
  const footerLinks = {
    Product: [
      { name: "Features", href: "#features" },
      { name: "How It Works", href: "#how-it-works" },
      { name: "Security", href: "#about" },
      { name: "Roadmap", href: "#" },
    ],
    Resources: [
      { name: "Documentation", href: "#" },
      { name: "API Reference", href: "#" },
      { name: "Tutorials", href: "#" },
      { name: "Blog", href: "#" },
    ],
    Company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" },
      { name: "Press Kit", href: "#" },
    ],
    Legal: [
      { name: "Terms of Service", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Disclaimer", href: "#" },
    ],
  };

  const socialLinks = [
    { Icon: Twitter, href: "https://x.com/Velarisx402", label: "Twitter", testId: "link-twitter" },
    { Icon: Github, href: "#", label: "GitHub", testId: "link-github" },
    { Icon: MessageCircle, href: "#", label: "Discord", testId: "link-discord" },
    { Icon: Send, href: "https://t.me/VelarisAI", label: "Telegram", testId: "link-telegram" },
  ];

  return (
    <footer className="bg-[hsl(220_13%_5%)] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logoImage} 
                alt="VelarisX402" 
                className="w-12 h-12"
              />
              <span className="text-xl font-bold text-white">VelarisX402</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-xs">
              Your autonomous yield partner on Solana. Powered by x402 internet-native payment protocol.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, href, label, testId }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={testId}
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[#191F99] flex items-center justify-center transition-colors group"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 VelarisX402. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Built on Solana
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
