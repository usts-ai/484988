jest.mock('framer-motion', () => {
  const React = require('react');

  const motionProps = [
    'initial', 'animate', 'exit', 'transition', 'whileHover', 'whileTap',
    'whileInView', 'viewport', 'style',
  ];

  const createMotionComponent = (Tag: string) =>
    ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
      const domProps = { ...props };
      motionProps.forEach((key) => delete domProps[key]);
      return React.createElement(Tag, domProps, children);
    };

  const motion = {
    div: createMotionComponent('div'),
    header: createMotionComponent('header'),
    section: createMotionComponent('section'),
    footer: createMotionComponent('footer'),
    a: createMotionComponent('a'),
    button: createMotionComponent('button'),
    span: createMotionComponent('span'),
    p: createMotionComponent('p'),
    h1: createMotionComponent('h1'),
    h2: createMotionComponent('h2'),
    h3: createMotionComponent('h3'),
    h4: createMotionComponent('h4'),
    article: createMotionComponent('article'),
    ul: createMotionComponent('ul'),
    li: createMotionComponent('li'),
  };

  return {
    motion,
    AnimatePresence: ({ children }: React.PropsWithChildren) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});

import '@testing-library/jest-dom';
