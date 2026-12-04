import React from 'react';

export const FloatingActions = ({ onBookClick }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 pointer-events-none">
      {/* WhatsApp Floating Action Button (Oreo Style) */}
      <a
        href="https://wa.me/919662365917?text=Hello%20Khetan%20Hospital,%20I%20would%20like%20to%20book%20an%20OPD%20appointment."
        target="_blank"
        rel="noreferrer"
        aria-label="Book OPD via WhatsApp"
        className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#20ba59] transition-all duration-300 hover:scale-105 group border-2 border-white"
      >
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 text-white"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.625.188.297.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.516 1.563.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.094 1.781.844 2.078 1 .297.141.5.219.578.344.078.125.078.719-.172 1.422z" />
          </svg>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping"></span>
        </div>
      </a>
    </div>
  );
};
