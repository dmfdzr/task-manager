import { AlertTriangle } from "lucide-react";
import Button from "./Button.jsx";
import Modal from "./Modal.jsx";

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, description, confirmLabel = "Delete", isLoading = false }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col gap-5">
        <div className="flex items-start gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-danger-light">
            <AlertTriangle className="h-5 w-5 text-danger" />
          </span>
          <p className="mt-1 text-sm leading-6 text-text-secondary">{description}</p>
        </div>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="button" variant="danger" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? "Deleting..." : confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
