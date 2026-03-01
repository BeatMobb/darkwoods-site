import React from 'react';
import { Instagram, Youtube, Twitter, Facebook } from 'lucide-react';

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
  </svg>
);

const ThreadsIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.028-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.409 3.616 8.814 3.594 12c.022 3.187.713 5.592 2.052 7.155 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 012.322.157v-.36c0-.834-.306-1.517-.913-2.033-.615-.524-1.494-.793-2.612-.8-1.06.012-1.952.274-2.648.78l-.994-1.67C8.867 6.17 10.19 5.8 11.73 5.787c1.584.008 2.923.437 3.981 1.276 1.094.866 1.647 2.057 1.647 3.541v4.677a8.765 8.765 0 01.36 1.104c.753 2.91-.076 5.694-2.237 7.651C13.822 25.046 11.9 24 12.186 24zm-.351-9.645c-.76.044-1.374.271-1.78.657-.36.345-.533.78-.508 1.261.025.45.252.826.657 1.09.468.303 1.086.45 1.838.409.993-.054 1.758-.404 2.275-1.04.45-.553.69-1.295.714-2.207a11.777 11.777 0 00-2.196-.17z"/>
  </svg>
);

const AudioMackIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm-1 4v12l8-6-8-6z"/>
  </svg>
);

const BlueSkyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 01-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.204-.659-.299-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z"/>
  </svg>
);

const SubstackIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
  </svg>
);

const socialLinks = [
  { icon: Instagram,    name: 'Instagram',  color: 'hover:text-pink-500',    href: 'https://instagram.com/DarkwoodsMediagroup' },
  { icon: Youtube,      name: 'YouTube',    color: 'hover:text-red-500',     href: 'https://youtube.com/@DarkWoodsMediaGroup' },
  { icon: Twitter,      name: 'X',          color: 'hover:text-sky-400',     href: 'https://x.com/Darkwood_media' },
  { icon: Facebook,     name: 'Facebook',   color: 'hover:text-blue-500',    href: 'https://facebook.com/Darkwoodsmediagroup' },
  { icon: TikTokIcon,   name: 'TikTok',     color: 'hover:text-white',       href: 'https://tiktok.com/@Darkwoods_mediagroup' },
  { icon: ThreadsIcon,  name: 'Threads',    color: 'hover:text-neutral-200', href: 'https://threads.net/@Darkwoodsmediagroup' },
  { icon: AudioMackIcon,name: 'AudioMack',  color: 'hover:text-orange-400',  href: 'https://audiomack.com/DarkWoodsMediagroup' },
  { icon: BlueSkyIcon,  name: 'Bluesky',    color: 'hover:text-sky-300',     href: 'https://bsky.app/profile/Darkwoodsmedia.bsky.social' },
  { icon: SubstackIcon, name: 'Substack',   color: 'hover:text-orange-500',  href: 'https://darkwoodsmedia.substack.com' },
];

const Footer = () => {
  return (
    <footer className="pt-12 pb-8 px-4 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto">

        {/* Social Icons Row */}
        <div className="flex flex-wrap items-center justify-center gap-5 mb-10">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className={`group flex flex-col items-center gap-1.5 text-neutral-500 ${social.color} transition-colors duration-300`}
            >
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 group-hover:border-current flex items-center justify-center transition-all duration-300">
                <social.icon className="w-4 h-4" />
              </div>
              <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}>
                {social.name}
              </span>
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-800 to-transparent mb-8" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <img
              src="/images/logo-darkwoods.png"
              alt="DarkWoods Media Group"
              className="h-12 w-auto object-contain mb-1"
              style={{ filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.8))' }}
            />
            <p className="text-neutral-500 text-xs mt-1">Independent Label & Creative Collective</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-neutral-500 text-sm">
              © {new Date().getFullYear()} DarkWoods Media Group. All rights reserved.
            </p>
            <p className="text-neutral-600 text-xs mt-1">
              Crafted with passion in the underground
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
