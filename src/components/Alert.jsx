import React, { forwardRef, useImperativeHandle, useRef } from 'react';

export const Alert = forwardRef((props, ref) => {
  const dialog = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
    close() {
      dialog.current.close();
    }
  }));

  return (
   <dialog
  ref={dialog}
  className="p-4 rounded-md w-80 bg-amber-200 text-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
>
  <form method="dialog" className="flex flex-col gap-4">
    <p>{props.children || "Alert! Fields Cannot be Empty"}</p>
    <button className="bg-amber-700 text-white px-4 py-2 rounded">
      Close
    </button>
  </form>
</dialog>

  );
});
