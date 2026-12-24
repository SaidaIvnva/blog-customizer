import type { Decorator } from '../story-types';

import styles from './StoryDecorator.module.scss';

export const StoryDecorator: Decorator = (Story) => (
  <div className={styles.storybookContainer}>
    <Story />
  </div>
);
