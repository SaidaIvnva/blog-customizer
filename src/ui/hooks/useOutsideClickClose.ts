import { useEffect } from 'react';

import type * as React from 'react';

type UseOutsideClickClose = {
  isOpen: boolean;
  onChange: (newValue: boolean) => void;
  onClose?: () => void;
  rootRef: React.RefObject<HTMLDivElement | null>;
};

export const useOutsideClickClose = ({
  isOpen,
  rootRef,
  onClose,
  onChange,
}: UseOutsideClickClose): void => {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent): void => {
      const { target } = event;
      if (target instanceof Node && !rootRef.current?.contains(target)) {
        isOpen && onClose?.();
        onChange?.(false);
      }
    };

    if (!isOpen) {
      return;
    }

    window.addEventListener('pointerdown', handlePointerDown);

    return (): void => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [onClose, onChange, isOpen, rootRef]);
};
