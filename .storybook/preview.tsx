import React from 'react';
import type { Preview } from '@storybook/react-vite';
import { StorybookMainLayout } from './components';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    docs: {
      story: {
        height: '600px'
      }
    },
    options: {
      storySort: {
        order: ['Data Display', 'Documentation', 'Feedback', 'Inputs', 'Surfaces', 'Utils / Providers']
      }
    }
  },
  decorators: [
    (Story, context) => {
      if (context.viewMode === 'docs') {
        return <Story />;
      }

      const [category, title] = context.title.split('/');

      return (
        <StorybookMainLayout title={title ?? category}>
          <Story />
        </StorybookMainLayout>
      );
    }
  ]
};

export default preview;
