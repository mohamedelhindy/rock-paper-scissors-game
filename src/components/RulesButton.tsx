import { useState } from "react";
import { RulesModal } from "./RulesModal";

export const RulesButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const onClick = () => setIsOpen(true);
  return (
    <>
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8">
        <button
          onClick={onClick}
          className="cursor-pointer rounded-lg border border-white px-8 py-2 text-sm tracking-[3px] text-white transition-all duration-200 hover:bg-white hover:text-slate-900"
        >
          RULES
        </button>
      </div>

      {isOpen && <RulesModal onClose={() => setIsOpen(false)} />}
    </>
  );
};
