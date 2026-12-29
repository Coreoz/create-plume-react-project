import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Link from '@theme/action/link/Link';
import installI18nModule from '@i18n/i18n-module';
import { render, screen } from '@testing-library/react';
import { configureGlobalInjector, Injector } from 'plume-ts-di';
import { describe, expect, it, beforeAll } from 'vitest';
import { createInjector } from '../../TestUtils';

describe('Button', () => {
  beforeAll(() => {
    const injector: Injector = createInjector();
    installI18nModule(injector);
    configureGlobalInjector(injector);
  });

  it('should render a disabled "click me" submit button', async () => {
    // Render action button
    render(
      <Button disabled dataTestId="custom-button">
        Click me
      </Button>,
    );

    // Get tested element
    const button: HTMLElement = screen.getByTestId('custom-button');

    // Results
    expect(button).toHaveProperty('disabled', true);
    expect(button.textContent).toBe('Click me');
    expect(button).toHaveProperty('type', 'submit');
  });

  it('should render a button with onClick as type button', () => {
    render(
      <Button dataTestId="click-button" label="Click me" onClick={() => undefined} />,
    );

    const button: HTMLElement = screen.getByTestId('click-button');

    expect(button).toHaveProperty('type', 'button');
    expect(button).toHaveProperty('disabled', false);
  });

  it('should render an icon and a tooltip', () => {
    render(
      <Button dataTestId="icon-button" icon="star" tooltip="Add to favorites" />,
    );

    const button: HTMLElement = screen.getByTestId('icon-button');
    const icon: HTMLElement | null = button.querySelector('[aria-hidden="true"]');

    expect(icon).not.toBeNull();
    expect(icon?.textContent).toBe('star');
    expect(button).toHaveAttribute('title', 'Add to favorites');
  });
});

describe('Link', () => {
  it('should render an anchor with its label and href', () => {
    render(
      <Link href="/home" label="Home" dataTestId="home-link" />,
    );

    const link: HTMLElement = screen.getByTestId('home-link');

    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/home');
    expect(link.textContent).toBe('Home');
  });

  it('should render a custom component', () => {
    render(
      <Link component="button" label="Custom link" dataTestId="custom-link" />,
    );

    const link: HTMLElement = screen.getByTestId('custom-link');

    expect(link.tagName).toBe('BUTTON');
    expect(link.textContent).toBe('Custom link');
  });
});

describe('ActionsContainer', () => {
  it('should render its children', () => {
    render(
      <ActionsContainer>
        <Button label="First" />
        <Button label="Second" />
      </ActionsContainer>,
    );

    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
  });
});
