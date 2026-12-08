import { useEffect } from 'react';

import type { RefObject } from 'react';
import type { OptionType } from 'src/constants/articleProps';

type UseEnterSubmit = {
  optionRef: RefObject<HTMLDivElement | null>;
  onChange?: (option: OptionType) => void;
  option: OptionType;
};

export const useEnterSubmit = ({
  optionRef,
  onChange,
  option,
}: UseEnterSubmit): void => {
  useEffect(() => {
    const optionHtml = optionRef.current;

    if (!optionHtml) return;

    const handleEnterKeyDown = (event: KeyboardEvent): void => {
      if (document.activeElement === optionHtml && event.key === 'Enter') {
        event.preventDefault();
        onChange?.(option);
      }
    };

    optionHtml.addEventListener('keydown', handleEnterKeyDown);

    return (): void => {
      optionHtml.removeEventListener('keydown', handleEnterKeyDown);
    };
  }, [onChange, option, optionRef]);
};
