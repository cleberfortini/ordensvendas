sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ordensvendas/test/integration/pages/ZC_DEMO_PO_HDR_02List.gen",
	"ordensvendas/test/integration/pages/ZC_DEMO_PO_HDR_02ObjectPage.gen"
], function (JourneyRunner, ZC_DEMO_PO_HDR_02ListGenerated, ZC_DEMO_PO_HDR_02ObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ordensvendas') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_DEMO_PO_HDR_02ListGenerated: ZC_DEMO_PO_HDR_02ListGenerated,
			onTheZC_DEMO_PO_HDR_02ObjectPageGenerated: ZC_DEMO_PO_HDR_02ObjectPageGenerated
        },
        async: true
    });

    return runner;
});

