import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin } from 'lucide-react';
import Cloth from './Cloth';
import { PROFILE } from '../data/resume';

export default function Contact({ motif }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The address is on screen, so it can still be selected by hand.
    }
  };

  return (
    <footer id="contact" className="bg-cloth text-white transition-colors duration-700">
      <div className="relative h-52 overflow-hidden sm:h-64">
        <Cloth motif={motif} edge={false} />
      </div>
      <div className="shell py-16 sm:py-20">
        <h2 className="wide max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
          Hiring a graduate engineer? I’d like to hear from you.
        </h2>
        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-8 inline-block break-all text-xl font-semibold text-gold underline decoration-2 underline-offset-8 transition-colors hover:text-white sm:text-3xl"
        >
          {PROFILE.email}
        </a>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="btn-gold">
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-line">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-line">
            <Github size={18} aria-hidden="true" /> GitHub
          </a>
          <a href={PROFILE.resume} download="Ahmad-Najmi-Resume.pdf" className="btn-line">
            <Download size={18} aria-hidden="true" /> Download resume
          </a>
        </div>
        <p className="mt-14 text-sm text-white/80">© {new Date().getFullYear()} Ahmad Najmi Bin Mahari</p>
      </div>
    </footer>
  );
}
