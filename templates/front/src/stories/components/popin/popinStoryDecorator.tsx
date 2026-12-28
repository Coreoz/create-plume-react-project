import type { Decorator } from '@storybook/react-vite';

const popinStoryDecorator: Decorator = (
  Story: Parameters<Decorator>[0],
) => (
  <div
    style={{
      position: 'relative',
      width: '600px',
      height: '400px',
      overflow: 'hidden',
      transform: 'translateZ(0)',
    }}
  >
    <Story />
  </div>
);

export default popinStoryDecorator;
