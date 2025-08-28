sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/UIComponent"
], function(Controller, UIComponent) {
	"use strict";

	return Controller.extend("converted.helloworldview.controller.App", {
		onInit: function() {
			// Get the router instance
			const oRouter = UIComponent.getRouterFor(this);

			//Error handling for routing
			oRouter.attachBypassed(function(oEvent) {
				const sHash = oEvent.getParameter("hash");
				console.warn(`Route bypassed: ${sHash}`); //More informative logging
				//Handle the bypassed route appropriately, e.g., display a 404 page
			});

			//Navigate to main view if no hash is set
			if (!window.location.hash || window.location.hash === "#") {
				oRouter.navTo("RouteMain"); //Direct navigation without timeout
			}
		}
	});
});
