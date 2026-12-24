/** Small honest label shown until the client approves a list (see site.config.js). */
export default function SampleNote({ show, children, className = '' }) {
  if (!show) return null;
  return <p className={`max-w-[60ch] border-l-2 border-gold pl-3 text-[0.94rem] ${className}`}>{children}</p>;
}
