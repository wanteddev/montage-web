import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { useRef, useState } from 'react';
import { axe } from 'vitest-axe';

import { BottomNavigation, BottomNavigationItem } from '.';

import type { BottomNavigationProps } from '.';

const scrollTo = (y: number) => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });

  act(() => {
    fireEvent.scroll(window);
  });
};

describe('when given bottom navigation', () => {
  afterEach(() => {
    cleanup();
  });

  const renderNavigation = () =>
    render(
      <BottomNavigation defaultValue="1" aria-label="navigation">
        <BottomNavigationItem
          data-testid="item-1"
          value="1"
          label="One"
          icon={<span data-testid="icon-1" />}
          activeIcon={<span data-testid="active-icon-1" />}
        />
        <BottomNavigationItem
          data-testid="item-2"
          value="2"
          label="Two"
          icon={<span data-testid="icon-2" />}
        />
      </BottomNavigation>,
    );

  it('should mark the selected item as current', () => {
    renderNavigation();

    expect(screen.getByTestId('item-1')).toHaveAttribute(
      'aria-current',
      'page',
    );

    fireEvent.click(screen.getByTestId('item-2'));

    expect(screen.getByTestId('item-1')).not.toHaveAttribute('aria-current');
    expect(screen.getByTestId('item-2')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('should render activeIcon only while the item is active', () => {
    renderNavigation();

    expect(screen.getByTestId('active-icon-1')).toBeInTheDocument();
    expect(screen.queryByTestId('icon-1')).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId('item-2'));

    expect(screen.getByTestId('icon-1')).toBeInTheDocument();
    expect(screen.queryByTestId('active-icon-1')).not.toBeInTheDocument();
  });

  it('should fall back to icon when activeIcon is not given', () => {
    renderNavigation();

    fireEvent.click(screen.getByTestId('item-2'));

    expect(screen.getByTestId('icon-2')).toBeInTheDocument();
  });

  it('should pass accessibility test', async () => {
    const { container } = renderNavigation();

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('when given bottom navigation with scrollBehavior', () => {
  beforeEach(() => {
    // Scrollable range: 0 ~ 2000
    Object.defineProperty(document.body, 'clientHeight', {
      configurable: true,
      value: window.innerHeight + 2000,
    });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  });

  afterEach(() => {
    cleanup();
    delete (document.body as any).clientHeight;
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  });

  const renderNavigation = (
    scrollBehavior: BottomNavigationProps['scrollBehavior'] = 'hide',
  ) =>
    render(
      <BottomNavigation
        defaultValue="1"
        scrollBehavior={scrollBehavior}
        data-testid="navigation"
      >
        <BottomNavigationItem data-testid="item-1" value="1" label="One" />
        <BottomNavigationItem data-testid="item-2" value="2" label="Two" />
      </BottomNavigation>,
    );

  const isHidden = () =>
    screen.getByTestId('navigation').getAttribute('data-hidden') === 'true';

  const isScrollEnd = () =>
    screen.getByTestId('navigation').getAttribute('data-scroll-end') === 'true';

  it.each(['none', 'background'] as const)(
    'should not hide when scrollBehavior is %s',
    (scrollBehavior) => {
      renderNavigation(scrollBehavior);

      scrollTo(500);

      expect(isHidden()).toBe(false);
    },
  );

  it.each([
    ['none', false, false],
    ['background', true, false],
    ['hide', false, true],
    ['all', true, true],
  ] as const)(
    'should apply only the behaviors of %s',
    (scrollBehavior, background, hide) => {
      renderNavigation(scrollBehavior);

      scrollTo(1000);
      expect(isHidden()).toBe(hide);
      expect(isScrollEnd()).toBe(false);

      scrollTo(2000);
      expect(isHidden()).toBe(false);
      expect(isScrollEnd()).toBe(background);
    },
  );

  it('should hide after scrolling down 66px and show after scrolling up 8px', () => {
    renderNavigation();

    scrollTo(40);
    scrollTo(65);
    expect(isHidden()).toBe(false);

    scrollTo(66);
    expect(isHidden()).toBe(true);

    scrollTo(59);
    expect(isHidden()).toBe(true);

    scrollTo(58);
    expect(isHidden()).toBe(false);
  });

  it('should restart the distance when the direction changes', () => {
    renderNavigation();

    scrollTo(50);
    scrollTo(45);
    scrollTo(100);
    expect(isHidden()).toBe(false);

    scrollTo(111);
    expect(isHidden()).toBe(true);
  });

  it('should always show at the top and the bottom of the page', () => {
    renderNavigation();

    scrollTo(1000);
    expect(isHidden()).toBe(true);

    scrollTo(2000);
    expect(isHidden()).toBe(false);

    scrollTo(1996);
    scrollTo(1000);
    scrollTo(1100);
    expect(isHidden()).toBe(true);

    scrollTo(0);
    expect(isHidden()).toBe(false);
  });

  it('should show when the controlled value changes', () => {
    const { rerender } = render(
      <BottomNavigation
        value="1"
        scrollBehavior="hide"
        data-testid="navigation"
      >
        <BottomNavigationItem value="1" label="One" />
        <BottomNavigationItem value="2" label="Two" />
      </BottomNavigation>,
    );

    scrollTo(1000);
    expect(isHidden()).toBe(true);

    rerender(
      <BottomNavigation
        value="2"
        scrollBehavior="hide"
        data-testid="navigation"
      >
        <BottomNavigationItem value="1" label="One" />
        <BottomNavigationItem value="2" label="Two" />
      </BottomNavigation>,
    );

    expect(isHidden()).toBe(false);
  });

  it('should show when the value changes', () => {
    renderNavigation();

    scrollTo(1000);
    expect(isHidden()).toBe(true);

    fireEvent.click(screen.getByTestId('item-2'));

    expect(isHidden()).toBe(false);
  });
});

describe('when given bottom navigation with scrollBehaviorContainer', () => {
  afterEach(() => {
    cleanup();
  });

  const Example = ({ asRef }: { asRef: boolean }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [element, setElement] = useState<HTMLDivElement | null>(null);

    return (
      <>
        <div
          data-testid="container"
          ref={(node) => {
            ref.current = node;
            setElement(node);
          }}
        />
        <BottomNavigation
          defaultValue="1"
          scrollBehavior="all"
          scrollBehaviorContainer={asRef ? ref : element}
          data-testid="navigation"
        >
          <BottomNavigationItem value="1" label="One" />
        </BottomNavigation>
      </>
    );
  };

  it.each([
    ['ref', true],
    ['element', false],
  ])('should follow the container given as %s', (_, asRef) => {
    render(<Example asRef={asRef} />);

    const container = screen.getByTestId('container');
    const navigation = screen.getByTestId('navigation');

    // Scrollable range: 0 ~ 2000
    Object.defineProperty(container, 'scrollHeight', { value: 2500 });
    Object.defineProperty(container, 'clientHeight', { value: 500 });

    const scrollContainerTo = (y: number) => {
      container.scrollTop = y;
      fireEvent.scroll(container);
    };

    scrollContainerTo(1000);
    expect(navigation).toHaveAttribute('data-hidden', 'true');

    scrollContainerTo(2000);
    expect(navigation).toHaveAttribute('data-hidden', 'false');
    expect(navigation).toHaveAttribute('data-scroll-end', 'true');
  });

  it('should follow a container that the ref gets later', () => {
    const Late = () => {
      const ref = useRef<HTMLDivElement>(null);
      const [mounted, setMounted] = useState(false);

      return (
        <>
          <button data-testid="mount" onClick={() => setMounted(true)} />
          {mounted && <div data-testid="container" ref={ref} />}
          <BottomNavigation
            defaultValue="1"
            scrollBehavior="hide"
            scrollBehaviorContainer={ref}
            data-testid="navigation"
          >
            <BottomNavigationItem value="1" label="One" />
          </BottomNavigation>
        </>
      );
    };

    render(<Late />);

    fireEvent.click(screen.getByTestId('mount'));

    const container = screen.getByTestId('container');

    Object.defineProperty(container, 'scrollHeight', { value: 2500 });
    Object.defineProperty(container, 'clientHeight', { value: 500 });

    container.scrollTop = 1000;
    fireEvent.scroll(container);

    expect(screen.getByTestId('navigation')).toHaveAttribute(
      'data-hidden',
      'true',
    );
  });
});
