interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal = ({ onClose }: RulesModalProps) => {
  return (
    <div className="z-90 fixed inset-0 flex items-center justify-center bg-black/50 page-enter px-3">
      <div className="flex flex-col gap-10 w-fit h-fit bg-white p-8 rounded-lg">
        <div className="flex justify-between">
          <h1 className="text-2xl font-bold">RULES</h1>

          <button onClick={onClose}>
            <img
              className="cursor-pointer"
              src="../assets/images/icon-close.svg"
              alt="close button"
            />
          </button>
        </div>

        <div className="h-auto md:w-[300px] lg:w-[350px]">
          <img
            className="w-full h-full"
            src="../assets/images/image-rules.svg"
            alt="rules"
          />
        </div>
      </div>
    </div>
  );
};
