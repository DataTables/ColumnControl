import { createElement } from '../util';
import { IContentConfig, IContentPlugin } from './content';

export interface ISpacerConfig extends IContentConfig {
	/** Element class name */
	className: string;

	/** Element text (shown in dropdown) */
	text: string;

	/**
	 * Button text default - if no button specific text, or language string for
	 * the button is given.
	 */
	textDefault: string;
}

export interface ISpacer extends Partial<ISpacerConfig> {
	extend: 'spacer';
}

export default {
	defaults: {
		className: 'dtcc-spacer',
		text: null,
		textDefault: ''
	},

	init(config) {
		let dt = this.dt();

		let spacer = createElement(
			'div',
			config.className,
			config.text ?? dt.i18n('columnControl.spacer', config.textDefault)
		);

		spacer.setAttribute('role', 'separator');

		return spacer;
	}
} as IContentPlugin<ISpacerConfig>;
