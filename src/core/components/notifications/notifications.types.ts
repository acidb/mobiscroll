export * from './notifications.types.public';

export interface INotificationOptions<T> {
  /**
   * Animation to use when the component is opened or closed.
   * @defaultValue undefined
   */
  animation?: 'pop' | 'slide-down' | 'slide-up' | 'slide-left' | 'slide-right' | boolean;
  /**
   * Specifies the DOM element in which the notification is rendered and positioned.
   * Can be a selector string or a DOM element.
   * @defaultValue 'body'
   */
  context?: string | HTMLElement;
  /**
   * Specifies a custom CSS class for the component.
   * @defaultValue undefined
   */
  cssClass?: string;
  /**
   * Controls the positioning of the component.
   * @defaultValue undefined
   */
  display?: 'bottom' | 'center' | 'top';
  /**
   * {@inheritDoc MbscPopupOptions.isOpen}
   * @defaultValue undefined
   */
  isOpen?: boolean;
  /**
   * Message to present.
   */
  message?: string;
  /**
   * {@inheritDoc MbscPopupOptions.theme}
   * @defaultValue undefined
   */
  theme?: string;
  /**
   * {@inheritDoc MbscPopupOptions.themeVariant}
   * @defaultValue undefined
   */
  themeVariant?: 'auto' | 'light' | 'dark';

  /** @hidden */
  callback?: (result: T) => void;

  /**
   * @event
   * Triggered when the component is closed.
   */
  onClose?: (result: T) => void;
}
