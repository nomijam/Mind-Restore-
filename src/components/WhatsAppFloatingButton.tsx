import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { usePractice } from '../context/PracticeContext';

export const WhatsAppFloatingButton: React.FC = () => {
  const { getWhatsAppLink } = usePractice();
  const [minimized, setMinimized] = useState(false);

  return (
    <div className="fixed bottom-18 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2 [contain:layout_style]">
      {/* Speech prompt */}
      {!minimized && (
        <div className="bg-white rounded-2xl p-3 shadow-lg border border-[#1C433E]/15 w-[290px] sm:w-[304px] max-w-[calc(100vw-2rem)] text-left relative group">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMinimized(true);
            }}
            className="absolute top-1 right-1 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#243333] hover:text-[#1C433E] hover:bg-neutral-100 active:bg-neutral-200 rounded-full cursor-pointer"
            aria-label="Dismiss chat prompt"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5 mb-0.5 pr-8">
            <span className="w-2 h-2 rounded-full bg-[#1C433E]" />
            <span className="text-[11px] font-semibold text-[#1C433E]">
              Have a question?
            </span>
          </div>
          <p className="text-xs text-neutral-700 pr-8">
            Chat with our clinical team (non-emergency inquiries).
          </p>
        </div>
      )}

      {/* Button */}
      <a
        href={getWhatsAppLink('Hello, I have an inquiry regarding psychological consultations.')}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#1C433E] hover:bg-[#14322e] text-white rounded-full shadow-md hover:shadow-lg transition-[transform,opacity] duration-200 active:scale-95 group focus:outline-none"
        aria-label="Chat with our clinical team on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 text-[#D8B878]" />
        <span className="text-xs font-semibold tracking-wide uppercase pr-1 hidden sm:inline">
          Chat with Our Team
        </span>
      </a>
    </div>
  );
};
