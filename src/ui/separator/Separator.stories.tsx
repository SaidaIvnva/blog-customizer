import { Separator } from './Separator';

import type { Meta, StoryObj } from '../story-types';

const meta: Meta<typeof Separator> = {
  component: Separator,
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const SelectStory: Story = {
  render: () => {
    return <Separator />;
  },
};
