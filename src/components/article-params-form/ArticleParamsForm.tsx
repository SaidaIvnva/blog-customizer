import { clsx } from 'clsx';
import { useId, useRef, useState } from 'react';
import {
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useOutsideClickClose } from 'src/ui/hooks/useOutsideClickClose';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import type { FormEvent } from 'react';
import type { ArticleStateType, OptionType } from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  onApply: (settings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  onApply,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(defaultArticleState);
  const editorRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useOutsideClickClose({ isOpen, rootRef: editorRef, onChange: setIsOpen });

  const updateDraft = (property: keyof ArticleStateType, option: OptionType): void => {
    setDraft((current) => ({ ...current, [property]: option }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onApply(draft);
  };

  const handleReset = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setDraft(defaultArticleState);
    onApply(defaultArticleState);
  };

  return (
    <div className={styles.editor} ref={editorRef}>
      <ArrowButton
        isOpen={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        controls={panelId}
      />
      <aside
        id={panelId}
        className={clsx(styles.container, { [styles.container_open]: isOpen })}
        aria-label="Параметры статьи"
        inert={!isOpen}
      >
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>
          <Select
            title="Шрифт"
            options={fontFamilyOptions}
            selected={draft.fontFamilyOption}
            onChange={(option) => updateDraft('fontFamilyOption', option)}
          />
          <RadioGroup
            name="fontSize"
            title="Размер шрифта"
            options={fontSizeOptions}
            selected={draft.fontSizeOption}
            onChange={(option) => updateDraft('fontSizeOption', option)}
          />
          <Select
            title="Цвет шрифта"
            options={fontColors}
            selected={draft.fontColor}
            onChange={(option) => updateDraft('fontColor', option)}
          />
          <div className={styles.divider} aria-hidden="true">
            <Separator />
          </div>
          <Select
            title="Цвет фона"
            options={backgroundColors}
            selected={draft.backgroundColor}
            onChange={(option) => updateDraft('backgroundColor', option)}
          />
          <Select
            title="Ширина контента"
            options={contentWidthArr}
            selected={draft.contentWidth}
            onChange={(option) => updateDraft('contentWidth', option)}
          />
          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
