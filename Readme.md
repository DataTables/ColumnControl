# ColumnControl

The ColumnControl extension for [DataTables](https://datatables.net/) adds column-specific controls to the header and footer cells of a table. It has a comprehensive set of controls built in (termed content types) that provide buttons and search options to control a column and can be expanded through plugins.


## Installation

The primary way to obtain ColumnControl is to use the [DataTables download builder](//datatables.net/download/) and select the "ColumnControl" option, along with any other components (and styling) you want to use in your tables.

The download builder provides instructions for how to use the software via the [DataTables CDN](https://cdn.datatables.net), or via a package manager such as NPM ([`datatables.net-columncontrol`](https://www.npmjs.com/package/datatables.net-columncontrol)).

See the [documentation](https://datatables.net/manual/extensions/columncontrol/installation) for full details.


## Basic usage

ColumControl is initialised using the `columnControl` option in the DataTables constructor - it takes an array of _content types_ which are used to specify the controls that will be shown. In this example, a simple search dropdown control is displayed in each header cell:

```js
new DataTable('#example', {
	columnControl: ['searchDropdown']
});
```

ColumControl also allows targeting of different content type into direct columns and into different rows in the header and footer of the table. See the [usage documentation](https://datatables.net/manual/extensions/columncontrol/usage) for further details.


## Documentation / support

* [Documentation](https://datatables.net/extensions/columncontrol/)
* [DataTables support forums](http://datatables.net/forums)
