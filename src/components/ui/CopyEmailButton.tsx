import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  variant?: 'primary' | 'secondary' | 'subtle';
  className?: string;
}

export const CopyEmailButton: React.FC<CopyEmailButtonProps> = ({
  email,
  variant = 'secondary',
  className = ''
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const baseStyles = "inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group cursor-pointer";
  
  const variantStyles = {
    primary: "bg-[#4E6B56] hover:bg-[#3B5342] text-white shadow-xs hover:shadow-sm",
    secondary: "bg-white hover:bg-[#F5F3EC] text-[#191C1B] border border-[#E8E5DD] hover:border-[#C8D8CC] shadow-xs",
    subtle: "text-[#4E6B56] hover:bg-[#EEF4F0] px-3 py-1.5 rounded-md"
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      aria-label={`Copy email address ${email}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-600 transition-transform duration-200 scale-110" />
          <span className="text-emerald-700 font-medium">Copied to clipboard</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-[#616763] group-hover:text-[#191C1B] transition-colors" />
          <span>Copy email</span>
        </>
      )}

      {/* Tooltip feedback */}
      {copied && (
        <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 text-xs text-white bg-[#191C1B] rounded shadow-md pointer-events-none whitespace-nowrap animate-fade-in">
          {email} copied!
        </span>
      )}
    </button>
  );
};
