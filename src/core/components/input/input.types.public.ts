import { IBaseProps } from '../../base';

/**
 * @nativeNote
 * The Input is a native `<input>`. Read its `value` property. Listen to its `input` event for every keystroke, or to `change` for when the
 * user finishes editing.
 * To set the value from code, set `value` on the [instance](../core-concepts/instance#the-getinst-method), not on the input: otherwise the
 * floating label isn't updated.
 * Setting it doesn't trigger `input` or `change`. See [Value binding](#value-binding).
 */
export interface MbscInputOptions extends IBaseProps {
  /**
   * Specifies the initial value of an uncontrolled input.
   * Use the [value](#opt-value) option to control the value.
   * @defaultValue undefined
   * @option react
   */
  defaultValue?: string;
  /**
   * Specifies the disabled state of the input.
   * @defaultValue false
   */
  disabled?: boolean;
  /**
   * If `true`, a down arrow icon is displayed at the end of the input, as on a dropdown.
   * Useful when the input opens a picker, such as a [Select](../select/api).
   * @defaultValue false
   * @option javascript
   * @option jquery
   */
  dropdown?: boolean;
  /**
   * Specifies the icon which will be displayed at the end of the input.
   * Use the [startIcon](#opt-startIcon) option for specifying an icon at the start.
   * @defaultValue undefined
   */
  endIcon?: string;
  /**
   * If `true`, the input will be displayed with error styles.
   * @defaultValue false
   */
  error?: boolean;
  /**
   * Error message for the input. If the [error](#opt-error) option is set to `true`, the message will be displayed.
   * @defaultValue undefined
   */
  errorMessage?: string;
  /**
   * Specifies the style of the input. Possible values:
   * - `'underline'`
   * - `'box'`
   * - `'outline'`
   *
   * The default value depends on the [theme](#opt-theme):
   * - iOS: `'underline'`
   * - Material: `'box'`
   * - Windows: `'outline'`
   *
   * @defaultValue undefined
   */
  inputStyle?: 'underline' | 'box' | 'outline';
  /**
   * Specifies the label of the input.
   * @defaultValue undefined
   */
  label?: string;
  /**
   * Specifies the position of the input label. Possible values:
   * - `'stacked'`
   * - `'inline'`
   * - `'floating'`
   *
   * The default value depends on the [theme](#opt-theme):
   * - iOS: `'inline'`
   * - Material: `'floating'`
   * - Windows: `'stacked'`
   *
   * @defaultValue undefined
   */
  labelStyle?: 'stacked' | 'inline' | 'floating';
  /**
   * Specifies the password toggle visibility on a password field.
   * @defaultValue false
   */
  passwordToggle?: boolean;
  /**
   * Specifies the placeholder text for the input.
   * @defaultValue undefined
   */
  placeholder?: string;
  /**
   * Specifies the icon which will be displayed at the start of the input.
   * Use the [endIcon](#opt-endIcon) option for specifying an icon at the end.
   * @defaultValue undefined
   */
  startIcon?: string;
  /**
   * If `true`, the value of the input is displayed as tags (chips).
   *
   * Use it on the input of a [Select](../select/api) with [multiple selection](../select/api#opt-selectMultiple):
   * each selected value is displayed as a tag. Pass the input to the Select with the
   * [inputElement](../select/api#opt-inputElement) option.
   * @defaultValue false
   * @option javascript
   * @option jquery
   */
  tags?: boolean;
  /**
   * Specifies the value of the input.
   * When set, the input is controlled: its value changes only when this option is updated,
   * e.g. from a change event handler.
   * Use the [defaultValue](#opt-defaultValue) option to specify the initial value of an uncontrolled input.
   * @defaultValue undefined
   * @option react
   */
  value?: string;

  // #region Hidden options

  /** @hidden */
  clearIcon?: string;
  /** @hidden */
  dropdownIcon?: string;
  /** @hidden */
  endIconSrc?: string;
  /** @hidden */
  endIconSvg?: string;
  /** @hidden */
  hideIcon?: string;
  /** @hidden */
  hideIconSvg?: string;
  /** @hidden */
  inputClass?: string;
  /** @hidden */
  keepFocus?: boolean;
  /** @hidden */
  modelValue?: any;
  /** @hidden */
  notch?: boolean;
  /** @hidden */
  pickerMap?: any;
  /** @hidden */
  pickerValue?: any;
  /** @hidden */
  responsive?: any;
  /** @hidden */
  ripple?: boolean;
  /** @hidden */
  rows?: number;
  /** @hidden */
  showIcon?: string;
  /** @hidden */
  showIconSvg?: string;
  /** @hidden */
  startIconSrc?: string;
  /** @hidden */
  startIconSvg?: string;
  /** @hidden */
  type?: string;

  // Native input options

  /** @hidden */
  accept?: string;
  /** @hidden */
  autoCapitalize?: string;
  /** @hidden */
  autoComplete?: string;
  /** @hidden */
  autoCorrect?: string;
  /** @hidden */
  autoFocus?: boolean;
  /** @hidden */
  min?: number;
  /** @hidden */
  max?: number;
  /** @hidden */
  minLength?: number;
  /** @hidden */
  maxLength?: number;
  /** @hidden */
  pattern?: string;
  /** @hidden */
  readOnly?: boolean;
  /** @hidden */
  required?: boolean;
  /** @hidden */
  spellCheck?: boolean;
  /** @hidden */
  step?: number;

  /** @hidden */
  onClick?: any;
  /** @hidden */
  onFocus?: any;
  /** @hidden */
  onInput?: any; // Needed for Preact

  // #endregion Hidden options

  // #region Events

  /**
   * @event
   * Triggered when the value of the input changes.
   * @param event The change event of the underlying native element.
   * @option react
   */
  onChange?: (event: any) => void;

  // #endregion Events
}

/**
 * @nativeNote
 * The Dropdown is a native `<select>`. Read its `value` property and listen to its `change` event.
 * Setting `value` on the select or on the [instance](../core-concepts/instance#the-getinst-method) both update the component. Neither
 * triggers `change`. See [Value binding](#value-binding).
 */
export interface MbscDropdownOptions extends MbscInputOptions {
  /** @hidden */
  dropdown?: boolean;
  /** @hidden */
  placeholder?: string;
  /** @hidden */
  passwordToggle?: boolean;
  /** @hidden */
  tags?: boolean;
}

/**
 * @nativeNote
 * The Textarea is a native `<textarea>`. Read its `value` property. Listen to its `input` event for every keystroke, or to `change` for
 * when the user finishes editing.
 * To set the value from code, set `value` on the [instance](../core-concepts/instance#the-getinst-method), not on the textarea: otherwise
 * the textarea doesn't resize and the floating label isn't updated.
 * Setting it doesn't trigger `input` or `change`. See [Value binding](#value-binding).
 */
export interface MbscTextareaOptions extends MbscInputOptions {
  /**
   * Maximum number of rows to display before the textarea becomes scrollable.
   * @defaultValue 6
   */
  rows?: number;

  /** @hidden */
  dropdown?: boolean;
  /** @hidden */
  passwordToggle?: boolean;
  /** @hidden */
  tags?: boolean;
}
