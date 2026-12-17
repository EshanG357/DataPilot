
import { Dialog } from "@kobalte/core/dialog";

function KobalteTest() {
  return (
    <Dialog>
      <Dialog.Trigger class="rounded-lg bg-emerald-600 px-5 py-2.5 font-medium text-white hover:bg-emerald-500 transition">
        Test Kobalte Dialog
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay class="fixed inset-0 z-40 bg-black/60" />

        <Dialog.Content class="fixed left-1/2 top-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-700 bg-slate-900 p-6 text-white shadow-xl">
          <Dialog.Title class="text-xl font-bold">
            Kobalte is working!
          </Dialog.Title>

          <Dialog.Description class="mt-3 text-slate-400">
            This dialog is powered by Kobalte 2 and styled using Tailwind CSS 4.
          </Dialog.Description>

          <Dialog.CloseButton class="mt-6 rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-500">
            Close
          </Dialog.CloseButton>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}

export default KobalteTest;
