import Button from '@mui/material/Button';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Accordion from '.';

const meta = {
  title: 'Surfaces/Accordion',
  component: Accordion
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    list: [
      { title: 'Item 1', detail: 'Detail 1', actions: <Button>Action 1</Button> },
      { title: 'Item 2', detail: 'Detail 2' }
    ]
  }
};
