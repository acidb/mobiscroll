import { IBaseProps } from '../../base';

/**
 * @nativeNote
 * Each segment is a native `<input>`: a radio when `select` is `'single'`, a checkbox when it's `'multiple'`.
 * Read the `checked` property of the inputs and listen to their `change` event.
 * To select a segment from code, set `checked` on its [instance](../core-concepts/instance#the-getinst-method), not on the input. Setting
 * it doesn't trigger `change`. See [Value binding](#value-binding).
 */
export interface MbscSegmentedOptions extends IBaseProps {
  /**
   * Specifies the accessible name of the segmented button. Recommended for icon-only buttons.
   * @defaultValue undefined
   */
  ariaLabel?: string;
  /**
   * Specifies the checked state of the segmented button.
   * When set, the segmented button is controlled: its state changes only when this option is updated,
   * e.g. from a change event handler.
   * @nonAngularText Use the [defaultChecked](#opt-defaultChecked) option to specify the initial state of an uncontrolled segmented button.
   * @defaultValue undefined
   * @option react
   * @option angular
   */
  checked?: boolean;
  /**
   * Specifies the predefined color of the segmented button.
   * @defaultValue undefined
   */
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light';
  /**
   * Specifies the initial checked state of an uncontrolled segmented button.
   * Use the [checked](#opt-checked) option to control the state.
   * @defaultValue false
   * @option react
   * @option vue
   */
  defaultChecked?: boolean;
  /**
   * Specifies the description text of the segmented button.
   * @defaultValue undefined
   */
  description?: string;
  /**
   * Specifies the disabled state of the segmented button.
   * @defaultValue false
   */
  disabled?: boolean;
  /**
   * Specifies the icon which will be displayed at the end of the segmented button.
   * Use the [startIcon](#opt-startIcon) option for specifying an icon at the start.
   * @defaultValue undefined
   */
  endIcon?: any;
  /**
   * Specifies the icon for an icon-only segmented button.
   * @defaultValue undefined
   */
  icon?: any;
  /**
   * Specifies the id of the segmented button.
   * @defaultValue undefined
   */
  id?: string;
  /**
   * Specifies the label of the segmented button.
   * @defaultValue undefined
   */
  label?: string;
  /**
   * Specifies the name of the segmented button.
   * @defaultValue undefined
   */
  name?: string;
  /**
   * Specifies the icon which will be displayed at the start of the segmented button.
   * Use the [endIcon](#opt-endIcon) option for specifying an icon at the end.
   * @defaultValue undefined
   */
  startIcon?: any;
  /**
   * Specifies the value of the segmented button, which identifies it in its segmented group.
   * The value of the group is the value of the checked segmented button, or, when the group's `select` option is `'multiple'`,
   * an array of the values of the checked segmented buttons.
   * If not set, a generated id is used.
   * @defaultValue undefined
   * @option react
   * @option angular
   * @option vue
   */
  value?: any;

  /** @hidden */
  endIconSrc?: string;
  /** @hidden */
  endIconSvg?: string;
  /** @hidden */
  iconSrc?: string;
  /** @hidden */
  iconSvg?: string;
  /** @hidden */
  inputClass?: string;
  /** @hidden */
  modelValue?: boolean;
  /** @hidden */
  responsive?: any;
  /** @hidden */
  ripple?: boolean;
  /** @hidden */
  select?: 'single' | 'multiple';
  /** @hidden */
  startIconSrc?: string;
  /** @hidden */
  startIconSvg?: string;

  /** @hidden */
  onChange?: any;
}

export interface MbscSegmentedGroupOptions extends IBaseProps {
  /**
   * Specifies the predefined color for all the radio buttons in the group.
   * @defaultValue undefined
   */
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light';
  /**
   * Specifies the name for the radio button group.
   * @defaultValue undefined
   */
  name?: string;
  /**
   * Specifies the selection type of the segmented group.
   * @defaultValue 'single'
   */
  select?: 'single' | 'multiple';

  /** @hidden */
  drag?: boolean;
  /** @hidden */
  disabled?: boolean;
  /** @hidden */
  modelValue?: any;
  /** @hidden */
  value?: any;

  /** @hidden */
  onChange?: any;
}
