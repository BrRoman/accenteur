export default function Modal({ children, isModalOpen, closeModal }) {
  if (!isModalOpen) return null;

  return (
    <div
      id="popup-modal"
      tabindex="-1"
      // class="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      class="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full md:inset-0 bg-gray-500/50"
    >
      <div class="relative p-4 w-full max-w-md max-h-full bg-white rounded-lg shadow dark:bg-gray-800">
        <div class="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
          {children}
          <button onClick={closeModal}>Fermer</button>
        </div>
      </div>
    </div>
  );
}
