// scrollbar
$(".contentBox").overlayScrollbars({
    className: "os-theme-dark",
    resize: "none",
    sizeAutoCapable: true,
    clipAlways: true,
    normalizeRTL: true,
    paddingAbsolute: false,
    autoUpdate: null,
    autoUpdateInterval: 15,
    updateOnLoad: ["img"],
    nativeScrollbarsOverlaid: {
        showNativeScrollbars: false,
        initialize: true
    },
    overflowBehavior: {
        x: "hidden",
        y: "scroll"
    }
});