# ColumnControl

The ColumnControl extension for [DataTables](https://datatables.net/) adds column-specific controls to the header and footer cells of a table. It has a comprehensive set of controls built in (termed content types) that provide buttons and search options to control a column and can be expanded through plugins.


## Installation

To use ColumControl the primary way to obtain the software is to use the [DataTables downloader](//datatables.net/download). This has detailed instructions for how to use the software via the [DataTables CDN](//cdn.datatables.net), or via a package manager such as NPM ([`datatables.net-columncontrol`](https://www.npmjs.com/package/datatables.net-columncontrol)).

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
