import type { ComponentType, JSX } from 'react';
import type {
  Args,
  ComponentAnnotations,
  DecoratorFunction,
  ProjectAnnotations,
  StoryAnnotations,
  WebRenderer,
} from 'storybook/internal/types';

// These object-based stories use Storybook's core CSF types.
type ReactStoryRenderer<Props extends Args = Args> = WebRenderer & {
  component: ComponentType<Props>;
  storyResult: JSX.Element;
};

type StoryComponent = (...args: never[]) => JSX.Element;
type StoryProps<Component extends StoryComponent> =
  Parameters<Component> extends [infer Props extends Args]
    ? Props
    : Record<string, never>;

export type Meta<Component extends StoryComponent> = ComponentAnnotations<
  ReactStoryRenderer<StoryProps<Component>>,
  StoryProps<Component>
>;
export type StoryObj<Component extends StoryComponent> = StoryAnnotations<
  ReactStoryRenderer<StoryProps<Component>>,
  StoryProps<Component>
>;
export type Preview = ProjectAnnotations<ReactStoryRenderer>;
export type Decorator = DecoratorFunction<ReactStoryRenderer>;
