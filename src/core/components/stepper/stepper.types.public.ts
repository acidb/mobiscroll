import { IBaseProps } from '../../base';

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

  /** @hidden */
  onChange?: any;
}
