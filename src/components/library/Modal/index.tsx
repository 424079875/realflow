import React, {
  PropsWithChildren,
  useState,
  Fragment,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import {Dialog, Transition} from "@headlessui/react";
import classNames from "classnames";
import {HiOutlineXMark} from "react-icons/hi2";

interface IModal {
  panelClass?: string;
  title: string;
  containerClass?: string;
  children: React.ReactNode;
  preventClose?: boolean;
  onClose?: () => void;
}
export interface IModalRef {
  refsetOpen: (open: boolean) => void;
}

const defaultProps = {
  panelClass: "",
  containerClass: "",
};

const Modal = forwardRef<IModalRef, PropsWithChildren<IModal>>((props, ref) => {
  props = {...defaultProps, ...props};
  const {
    title,
    children,
    containerClass,
    panelClass,
    preventClose = false,
    onClose,
  } = props as Required<IModal>;
  const [open, setOpen] = useState(false);
  const handleClose = useCallback(() => {
    if (preventClose) {
      console.log("preventClose");
      onClose && onClose();
      return;
    }
    setOpen(false);
  }, [preventClose, onClose]);
  const refsetOpen = (open: boolean) => {
    setOpen(open);
  };
  useImperativeHandle(ref, () => ({
    refsetOpen,
  }));
  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-[100]" onClose={handleClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-mask transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-[51] overflow-y-auto">
          <div
            className={classNames(
              "flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0",
              containerClass,
            )}
          >
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel
                className={classNames(
                  "relative transform overflow-hidden rounded-lg bg-global-bg shadow-xl transition-all w-full max-w-full sm:max-w-modal border",
                  panelClass,
                )}
              >
                <div className="relative border-b py-5 text-center text-text-color">
                  <h3 className=" text-xl font-semibold">{title}</h3>
                  <span
                    className="absolute right-6 top-1/2 -translate-y-1/2 cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    <HiOutlineXMark size={22} />
                  </span>
                </div>
                {children}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
});

Modal.displayName = "Modal";
export default Modal;
