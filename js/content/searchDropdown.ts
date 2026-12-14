import { IContentPlugin } from './content';
import { ISearchListConfig } from './searchList';

export interface ISearchDropdownConfig extends ISearchListConfig {
	/** Button config */
	text: string;

	/**
	 * Button text default - if no button specific text, or language string for
	 * the button is given.
	 */
	textDefault: string;
}

export interface ISearchDropdown extends Partial<ISearchDropdownConfig> {
	extend: 'searchDropdown';
}

export default {
	defaults: {
		ajaxOnly: true,
		allowSearchList: true,
		className: 'searchDropdown',
		clear: true,
		columns: '',
		hidable: true,
		options: null,
		orthogonal: 'display',
		placeholder: '',
		search: true,
		select: true,
		text: null,
		textDefault: 'Search',
		title: null,
		titleDefault: '',
		titleAttr: ''
	},

	extend(config) {
		let dt = this.dt();

		return {
			extend: 'dropdown',
			icon: 'search',
			iconActive: 'searchActive',
			text: config.text ?? dt.i18n(
				'columnControl.searchDropdown',
				config.textDefault
			),
			content: [
				Object.assign(config, {
					extend: 'search'
				})
			]
		};
	}
} as IContentPlugin<ISearchDropdownConfig>;
