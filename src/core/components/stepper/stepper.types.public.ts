import { IBaseProps } from '../../base';

/**
 * @nativeNote
 * The Stepper is a native `<input>`. Read its `value` property (a string) and listen to its `change` event.
 * `change` fires when the user clicks + or −, and when the component corrects a value that's outside `min`, `max` or `step`.
 * To set the value from code, set `value` on the [instance](../core-concepts/instance#the-getinst-method), not on the input: the component
 * doesn't show a change made on the input.
 * Setting it doesn't trigger `change`. See [Value binding](#value-binding).
 */
export interface MbscStepperOptions extends IBaseProps {
  /**
   * Specifies the predefined color of the stepper.
   * @defaultValue undefined
   */
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light';
  /**
   * Specifies the initial value of an uncontrolled stepper.
   * Use the [value](#opt-value) option to control the value.
   * @defaultValue undefined
   * @option react
   * @option vue
   */
  defaultValue?: number;
  /**
   * Specifies the description text of the stepper.
   * @defaultValue undefined
   */
  description?: string;
  /**
   * Specifies the disabled state of the stepper.
   * @defaultValue false
   */
  disabled?: boolean;
  /**
   * Specifies the input field position compared to the +/- stepper buttons.
   * @defaultValue 'center'
   */
  inputPosition?: 'start' | 'end' | 'center';
  /**
   * Specifies the label of the stepper.
   * @defaultValue undefined
   */
  label?: string;
  /**
   * Specifies the minimum value that can be selected.
   * @defaultValue 0
   */
  min?: number;
  /**
   * Specifies the maximum value that can be selected.
   * @defaultValue 100
   */
  max?: number;
  /**
   * Specifies the step between values.
   * @defaultValue 1
   */
  step?: number;
  /**
   * Specifies the value of the stepper.
   * When set, the stepper is controlled: its value changes only when this option is updated,
   * e.g. from a change event handler.
   * Use the [defaultValue](#opt-defaultValue) option to specify the initial value of an uncontrolled stepper.
   * @defaultValue undefined
   * @option react
   */
  value?: number;

  /** @hidden */
  inputClass?: string;
  /** @hidden */
  modelValue?: number;
  /** @hidden */
  responsive?: any;

  // #region Events

  /**
   * @event
   * Triggered when the value of the stepper changes.
   * @param event The change event of the underlying input element.
   * @option react
   * @option vue
   */
  onChange?: (event: any) => void;

  // #endregion Events
}
