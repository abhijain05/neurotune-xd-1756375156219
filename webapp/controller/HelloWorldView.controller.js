sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageToast",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"sap/ui/model/Sorter"
], function(Controller, JSONModel, MessageToast, Filter, FilterOperator, Sorter) {
	"use strict";

	return Controller.extend("converted.helloworldview.controller.HelloWorldView", {
		onInit: function() {
			// Load mock data for orders
			const oOrdersModel = new JSONModel();
			oOrdersModel.loadData("model/mockData/orders.json");
			this.getView().setModel(oOrdersModel, "orders");
		},

		onSearch: function(oEvent) {
			const sQuery = oEvent.getParameter("newValue");
			const oTable = this.getView().byId("ordersTable");
			const oBinding = oTable.getBinding("items");
			const aFilters = [];

			if (sQuery) {
				aFilters.push(new Filter([
					new Filter("orderID", FilterOperator.Contains, sQuery),
					new Filter("product", FilterOperator.Contains, sQuery),
					new Filter("status", FilterOperator.Contains, sQuery)
				], false)); // OR condition for search across multiple fields
			}

			oBinding.filter(aFilters);
		},

		onFilterSelectChange: function(oEvent){
			const sStatusFilter = oEvent.getSource().getSelectedKey();
			const oTable = this.getView().byId("ordersTable");
			const oBinding = oTable.getBinding("items");
			const aFilters = [];

			if(sStatusFilter){
				aFilters.push(new Filter("status", FilterOperator.EQ, sStatusFilter));
			}
			oBinding.filter(aFilters);
		},

		onSort: function(oEvent){
			const sPath = oEvent.getSource().getSortProperty();
			const bDescending = oEvent.getSource().getSortDescending()
			const oSorter = new Sorter(sPath, bDescending)
			const oTable = this.getView().byId("ordersTable");
			const oBinding = oTable.getBinding("items");
			oBinding.sort(oSorter);
		}

	});
});
