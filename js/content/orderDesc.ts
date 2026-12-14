import Button from '../Button';
import { IContentConfig, IContentPlugin } from './content';

export interface IOrderDescConfig extends IContentConfig {
	/** Button class name */
	className: string;

	/** Button icon */
	icon: string;

	/** Button text (shown in dropdown) */
	text: string;

	/**
	 * Button text default - if no button specific text, or language string for
	 * the button is given.
	 */
	textDefault: string;
}

export interface IOrderDesc extends Partial<IOrderDescConfig> {
	extend: 'orderDesc';
}

export default {
	defaults: {
		className: 'orderDesc',
		icon: 'orderDesc',
		text: null,
		textDefault: 'Sort Descending'
	},

	init(config) {
		let dt = this.dt();
		let btn = new Button(dt, this)
			.text(
				config.text ??
					dt.i18n('columnControl.orderDesc', config.textDefault)
			)
			.icon(config.icon)
			.className(config.className)
			.handler(() => {
				this.dt()
					.order([
						{
							idx: this.idx(),
							dir: 'desc'
						}
					])
					.draw();
			});

		dt.on('order', (e, s, order) => {
			let found = order.some(
				o => o.col === this.idx() && o.dir === 'desc'
			);

			btn.active(found);
		});

		return btn.element();
	}
} as IContentPlugin<IOrderDescConfig>;
