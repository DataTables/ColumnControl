import { IColVisConfig } from './colVis';
import { IContentPlugin } from './content';

export interface IColVisDropdownConfig extends IColVisConfig {
	/** Button text */
	text: string | null;

	/**
	 * Button default text if no button specific text is given, or language
	 * string
	 */
	textDefault: string;
}

export interface IColVisDropdown extends Partial<IColVisDropdownConfig> {
	extend: 'colVisDropdown';
}

export default {
	defaults: {
		className: 'colVis',
		columns: '',
		search: false,
		select: false,
		text: null,
		textDefault: 'Column visibility',
		title: null,
		titleDefault: 'Column visibility'
	},

	extend(config) {
		let dt = this.dt();

		return {
			extend: 'dropdown',
			icon: 'columns',
			text:
				config.text ??
				dt.i18n('columnControl.colVisDropdown', config.textDefault),
			content: [
				Object.assign(config, {
					extend: 'colVis'
				})
			]
		};
	}
} as IContentPlugin<IColVisDropdownConfig>;
