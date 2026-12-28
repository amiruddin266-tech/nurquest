(()=>{"use strict";module.exports=["[project]/output/nurquest/src/components/AgeSelectorModal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AgeSelectorModal",
    ()=>AgeSelectorModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/Illustrations.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const groups = [
    {
        id: 'explorers',
        age: '2–6',
        name: {
            en: 'Little Explorers',
            bm: 'Penjelajah Cilik'
        },
        tagline: {
            en: 'Colours, sounds & simple wonders',
            bm: 'Warna, bunyi & keajaiban mudah'
        },
        accent: 'bg-[#A9E5D5]',
        illustration: 'elephant'
    },
    {
        id: 'seekers',
        age: '7–10',
        name: {
            en: 'Story Seekers',
            bm: 'Pencari Kisah'
        },
        tagline: {
            en: 'Stories, choices & bright discoveries',
            bm: 'Kisah, pilihan & penemuan ceria'
        },
        accent: 'bg-[#FFDCA0]',
        illustration: 'hoopoe'
    },
    {
        id: 'knights',
        age: '11–15',
        name: {
            en: 'Knowledge Knights',
            bm: 'Kesatria Ilmu'
        },
        tagline: {
            en: 'Ideas, reflection & real-life wisdom',
            bm: 'Idea, renungan & hikmah kehidupan'
        },
        accent: 'bg-[#CFC7F5]',
        illustration: 'stars'
    }
];
function AgeSelectorModal({ open, language, onSelect, onClose }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
            className: "absolute inset-0 z-50 flex items-end justify-center bg-night/65 p-3 backdrop-blur-sm sm:items-center sm:p-6",
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "realm-title",
                className: "relative max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-ink bg-cream p-5 shadow-[0_8px_0_#17324D] sm:p-7",
                initial: {
                    y: 50,
                    scale: .96
                },
                animate: {
                    y: 0,
                    scale: 1
                },
                exit: {
                    y: 50,
                    scale: .96
                },
                transition: {
                    type: 'spring',
                    stiffness: 280,
                    damping: 25
                },
                children: [
                    onClose && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onClose,
                        className: "absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-white",
                        "aria-label": "Close",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                            lineNumber: 27,
                            columnNumber: 188
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                        lineNumber: 27,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pr-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex rounded-full bg-teal/15 px-3 py-1 text-[11px] font-black uppercase tracking-[.14em] text-teal",
                                children: language === 'en' ? 'Choose your path' : 'Pilih laluan anda'
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                lineNumber: 30,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "realm-title",
                                className: "font-display mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl",
                                children: language === 'en' ? 'Where shall we begin?' : 'Di manakah kita bermula?'
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                lineNumber: 31,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm font-bold text-ink/60",
                                children: language === 'en' ? 'Every realm follows the learner’s age and pace.' : 'Setiap alam mengikut umur dan rentak pelajar.'
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                lineNumber: 32,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                        lineNumber: 29,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 grid gap-3 sm:grid-cols-3",
                        children: groups.map((group, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                type: "button",
                                onClick: ()=>onSelect(group.id),
                                className: `btn-3d group overflow-hidden p-3 text-left ${group.accent}`,
                                initial: {
                                    opacity: 0,
                                    y: 18
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .08 + index * .06
                                },
                                whileHover: {
                                    y: -3
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative overflow-hidden rounded-xl border-2 border-ink/20 bg-night",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Illustration"], {
                                                type: group.illustration,
                                                className: "aspect-[1.45] w-full",
                                                label: group.name[language]
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                                lineNumber: 46,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute right-2 top-2 rounded-full border-2 border-ink bg-white px-2.5 py-1 text-xs font-black",
                                                children: group.age
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                                lineNumber: 47,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                        lineNumber: 45,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-display mt-3 text-xl font-semibold leading-tight",
                                        children: group.name[language]
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                        lineNumber: 49,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 min-h-10 text-xs font-extrabold leading-relaxed text-ink/60",
                                        children: group.tagline[language]
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                        lineNumber: 50,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mt-3 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                                lineNumber: 51,
                                                columnNumber: 112
                                            }, this),
                                            language === 'en' ? 'Enter realm' : 'Masuk alam'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                        lineNumber: 51,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, group.id, true, {
                                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                                lineNumber: 37,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                        lineNumber: 35,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
                lineNumber: 19,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
            lineNumber: 18,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/output/nurquest/src/components/AgeSelectorModal.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/BadgesModal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BadgesModal",
    ()=>BadgesModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.mjs [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs [app-ssr] (ecmascript) <export default as LockKeyhole>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.mjs [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/data/badges.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const iconMap = {
    star: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"],
    heart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"],
    flame: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"],
    shield: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    award: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"],
    moon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"]
};
function BadgesModal({ language, progress }) {
    const unlockedCount = __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["badges"].filter((badge)=>progress.unlockedBadges.includes(badge.id)).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-full bg-[#E9F5EF] px-4 pb-32 pt-6 sm:px-9",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "flex items-end justify-between",
                    initial: {
                        opacity: 0,
                        y: 12
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-center gap-1.5 text-xs font-black uppercase tracking-[.16em] text-teal",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                                            size: 15
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                            lineNumber: 26,
                                            columnNumber: 113
                                        }, this),
                                        language === 'en' ? 'Treasure shelf' : 'Rak khazanah'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 26,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
                                    children: language === 'en' ? 'Badges of Light' : 'Lencana Cahaya'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 27,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-sm font-bold text-ink/55",
                                    children: language === 'en' ? 'Little milestones from a growing journey.' : 'Pencapaian kecil daripada jelajah yang berkembang.'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 28,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl border-2 border-ink bg-sun px-3 py-2 text-center shadow-[0_4px_0_#17324D]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-display text-2xl font-semibold",
                                    children: [
                                        unlockedCount,
                                        "/6"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 30,
                                    columnNumber: 114
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[9px] font-black uppercase tracking-wider",
                                    children: language === 'en' ? 'Found' : 'Ditemui'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 30,
                                    columnNumber: 190
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["badges"].map((badge, index)=>{
                        const unlocked = progress.unlockedBadges.includes(badge.id);
                        const Icon = iconMap[badge.icon];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].article, {
                            className: `relative overflow-hidden rounded-[1.5rem] border-2 p-4 text-center ${unlocked ? 'border-ink bg-white shadow-[0_5px_0_#17324D]' : 'border-ink/15 bg-[#DCE7E1] text-ink/45'}`,
                            initial: {
                                opacity: 0,
                                y: 15
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: index * .06
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `relative mx-auto grid h-24 w-24 place-items-center rounded-full border-2 ${unlocked ? 'border-ink bg-sun' : 'border-ink/20 bg-[#C8D3CD]'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            viewBox: "0 0 96 96",
                                            className: "absolute inset-0 h-full w-full",
                                            "aria-hidden": "true",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M48 5l8 9 12-3 4 12 12 4-3 12 9 9-9 9 3 12-12 4-4 12-12-3-8 9-9-9-12 3-4-12-12-4 3-12-9-9 9-9-3-12 12-4 4-12 12 3z",
                                                fill: unlocked ? '#FFD166' : '#C8D3CD',
                                                stroke: "#17324D",
                                                strokeWidth: unlocked ? 2.5 : 1.2
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                                lineNumber: 45,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                            lineNumber: 44,
                                            columnNumber: 19
                                        }, this),
                                        unlocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            size: 38,
                                            className: "relative text-ink",
                                            strokeWidth: 2.3
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                            lineNumber: 47,
                                            columnNumber: 31
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__["LockKeyhole"], {
                                            size: 30,
                                            className: "relative"
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                            lineNumber: 47,
                                            columnNumber: 100
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 43,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-display mt-3 text-lg font-semibold leading-tight",
                                    children: badge.title[language]
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 49,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-[11px] font-bold leading-relaxed opacity-70",
                                    children: badge.description[language]
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 50,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `mt-3 inline-flex rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${unlocked ? 'bg-teal/15 text-teal' : 'bg-ink/10'}`,
                                    children: badge.conditionText[language]
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                                    lineNumber: 51,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, badge.id, true, {
                            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                            lineNumber: 38,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 rounded-2xl border-2 border-dashed border-teal/35 bg-white/55 p-4 text-center text-xs font-bold leading-relaxed text-ink/55",
                    children: language === 'en' ? 'Keep learning with care — badges celebrate consistency, not competition.' : 'Teruskan belajar dengan tekun — lencana meraikan istiqamah, bukan persaingan.'
                }, void 0, false, {
                    fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/output/nurquest/src/components/BadgesModal.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/BottomNav.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BottomNav",
    ()=>BottomNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.mjs [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Map$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map.mjs [app-ssr] (ecmascript) <export default as Map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$notebook$2d$tabs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__NotebookTabs$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/notebook-tabs.mjs [app-ssr] (ecmascript) <export default as NotebookTabs>");
'use client';
;
;
;
const items = [
    {
        id: 'journey',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Map$3e$__["Map"],
        en: 'Journey',
        bm: 'Jelajah'
    },
    {
        id: 'badges',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"],
        en: 'Badges',
        bm: 'Lencana'
    },
    {
        id: 'parents',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$notebook$2d$tabs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__NotebookTabs$3e$__["NotebookTabs"],
        en: 'Parents',
        bm: 'Ibu Bapa'
    }
];
function BottomNav({ activeView, language, onViewChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "absolute inset-x-0 bottom-0 z-30 border-t-2 border-ink/10 bg-white/95 px-3 pb-[max(.65rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl",
        "aria-label": "Main navigation",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto grid max-w-md grid-cols-3 gap-2",
            children: items.map(({ id, icon: Icon, en, bm })=>{
                const active = activeView === id;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>onViewChange(id),
                    className: `relative flex h-[58px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-black transition-colors ${active ? 'text-ink' : 'text-ink/45 hover:text-ink/75'}`,
                    children: [
                        active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                            layoutId: "nav-pill",
                            className: "absolute inset-0 rounded-2xl border-2 border-ink bg-sun/80",
                            transition: {
                                type: 'spring',
                                stiffness: 350,
                                damping: 30
                            }
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/BottomNav.tsx",
                            lineNumber: 26,
                            columnNumber: 26
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                            size: 21,
                            strokeWidth: active ? 2.8 : 2.2,
                            className: "relative"
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/BottomNav.tsx",
                            lineNumber: 27,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "relative",
                            children: language === 'en' ? en : bm
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/BottomNav.tsx",
                            lineNumber: 28,
                            columnNumber: 15
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/output/nurquest/src/components/BottomNav.tsx",
                    lineNumber: 20,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/output/nurquest/src/components/BottomNav.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/output/nurquest/src/components/BottomNav.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/Header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2d$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__WandSparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wand-sparkles.mjs [app-ssr] (ecmascript) <export default as WandSparkles>");
'use client';
;
;
;
function Header({ progress, language, onLanguageChange, onSwitchRealm }) {
    const xpInLevel = progress.xp % 250;
    const xpPercent = Math.min(100, xpInLevel / 250 * 100);
    const levelLabel = language === 'en' ? `Level ${progress.level}` : `Tahap ${progress.level}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "relative z-20 border-b-2 border-ink/10 bg-cream/95 px-4 pb-3 pt-3 backdrop-blur-md sm:px-7",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onSwitchRealm,
                        className: "group flex min-w-0 items-center gap-2 text-left",
                        "aria-label": language === 'en' ? 'Switch learning realm' : 'Tukar alam pembelajaran',
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grid h-10 w-10 shrink-0 place-items-center rounded-[14px] border-2 border-ink bg-sun shadow-[0_3px_0_#17324D] transition-transform group-hover:-rotate-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2d$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__WandSparkles$3e$__["WandSparkles"], {
                                    size: 21,
                                    strokeWidth: 2.6
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                    lineNumber: 22,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display block truncate text-xl font-semibold leading-none tracking-tight",
                                        children: "NurQuest"
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                        lineNumber: 25,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mt-1 block truncate text-[10px] font-extrabold uppercase tracking-[.16em] text-teal",
                                        children: "Projek AI Rakyat Digital"
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                        lineNumber: 26,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex shrink-0 items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden items-center gap-1 rounded-full border-2 border-ink/15 bg-white px-2.5 py-1.5 text-xs font-black text-ink sm:flex",
                                title: language === 'en' ? 'Learning streak' : 'Rekod pembelajaran',
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                                        size: 16,
                                        className: "text-coral",
                                        fill: "currentColor"
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                        lineNumber: 32,
                                        columnNumber: 13
                                    }, this),
                                    progress.streak
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden items-center gap-1 rounded-full border-2 border-ink/15 bg-white px-2.5 py-1.5 text-xs font-black text-ink sm:flex",
                                title: "Istiqamah shield",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                        size: 16,
                                        className: "text-teal"
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                        lineNumber: 36,
                                        columnNumber: 13
                                    }, this),
                                    progress.istiqamahShields
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex rounded-full border-2 border-ink bg-white p-0.5 shadow-[0_3px_0_#17324D]",
                                "aria-label": "Language",
                                children: [
                                    'en',
                                    'bm'
                                ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onLanguageChange(item),
                                        className: `rounded-full px-2.5 py-1 text-[11px] font-black uppercase transition-colors ${language === item ? 'bg-ink text-white' : 'text-ink/55 hover:text-ink'}`,
                                        "aria-pressed": language === item,
                                        children: item
                                    }, item, false, {
                                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                        lineNumber: 41,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 grid grid-cols-[auto_1fr_auto] items-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-display text-xs font-semibold text-ink/70",
                        children: levelLabel
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-3 overflow-hidden rounded-full border-2 border-ink bg-white",
                        "aria-label": `${progress.xp} XP`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "h-full rounded-full bg-gradient-to-r from-teal to-[#68D5A7]",
                            initial: {
                                width: 0
                            },
                            animate: {
                                width: `${xpPercent}%`
                            },
                            transition: {
                                type: 'spring',
                                stiffness: 90,
                                damping: 18
                            }
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/Header.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-1 text-xs font-black text-ink",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                size: 14,
                                className: "text-[#E59F00]"
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                                lineNumber: 65,
                                columnNumber: 79
                            }, this),
                            progress.xp,
                            " XP"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/Header.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Header.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/output/nurquest/src/components/Header.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/Illustrations.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Illustration",
    ()=>Illustration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const common = {
    stroke: '#17324D',
    strokeWidth: 3,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
};
function SceneContent({ type }) {
    switch(type){
        case 'elephant':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "70",
                        cy: "41",
                        r: "26",
                        fill: "#FFD166",
                        opacity: ".65"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 11,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 170c44-29 79-18 111 3s70 17 129-9v56H0z",
                        fill: "#F0B86E"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 12,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M113 126c1-32 19-51 48-51 27 0 46 19 46 49v34h-17v-27h-57v27h-17z",
                        fill: "#A8BED0",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 13,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                        cx: "191",
                        cy: "101",
                        rx: "25",
                        ry: "30",
                        fill: "#BDD0DC",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M207 109c19 13 15 43-1 50-10 4-15-5-6-10 10-6 8-20 1-25",
                        fill: "none",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 15,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "199",
                        cy: "94",
                        r: "2.8",
                        fill: "#17324D"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M179 91c-20-16-30 4-18 22 8 11 23 3 18-22z",
                        fill: "#93B0C5",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M40 72q10-14 20 0M61 62q10-14 20 0M84 77q9-13 18 0",
                        fill: "none",
                        ...common,
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 18,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M22 159l20-48 20 48M29 142h26M75 164l15-37 15 37M81 149h18",
                        fill: "#45A585",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 10,
                columnNumber: 9
            }, this);
        case 'whale':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "189",
                        cy: "45",
                        r: "24",
                        fill: "#FFD166"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 108c35-18 57 15 91 0s58 12 87-2 48-5 62 4v110H0z",
                        fill: "#51B7C7"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 139c34-17 63 10 94-2s62 16 96-2 46-4 50 1",
                        fill: "none",
                        stroke: "#D7F5F4",
                        strokeWidth: "5"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M55 161c24-40 91-40 119 0 14 0 24-9 33-18 4 17-2 28-15 34 11 3 17 10 20 19-14 0-27-4-38-14-34 27-97 19-119-21z",
                        fill: "#265B7F",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "80",
                        cy: "153",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M60 142c-8-19 1-31 11-37-1 11 4 17 12 21 0-13 7-22 16-25 1 15-5 28-19 38",
                        fill: "#A9E2DF",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "34",
                        cy: "181",
                        r: "5",
                        fill: "none",
                        stroke: "#D7F5F4",
                        strokeWidth: "3"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "42",
                        cy: "162",
                        r: "3",
                        fill: "none",
                        stroke: "#D7F5F4",
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "211",
                        cy: "122",
                        r: "4",
                        fill: "none",
                        stroke: "#D7F5F4",
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 24,
                columnNumber: 9
            }, this);
        case 'ark':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "49",
                        cy: "44",
                        r: "25",
                        fill: "#FFD166"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 145c38-25 64 14 101-4s68 16 103-4c13-8 25-7 36 0v83H0z",
                        fill: "#3DA9B7"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 178c39-24 69 13 108-6s69 20 108-3c9-5 17-5 24-2",
                        fill: "none",
                        stroke: "#CFF3EE",
                        strokeWidth: "5"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M48 107h151l-22 58H70z",
                        fill: "#A96042",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M71 106V71h104v35",
                        fill: "#F1C47B",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M112 71V42h48v29M136 42V22",
                        fill: "none",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M137 23q26 6 34 21h-34z",
                        fill: "#FF7A68",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "88",
                        y: "84",
                        width: "22",
                        height: "22",
                        rx: "11",
                        fill: "#5CB8C9",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "136",
                        y: "84",
                        width: "22",
                        height: "22",
                        rx: "11",
                        fill: "#5CB8C9",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M26 90q10-15 21 0M191 66q10-15 21 0",
                        fill: "none",
                        ...common,
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 48,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 38,
                columnNumber: 9
            }, this);
        case 'hoopoe':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "180",
                        cy: "48",
                        r: "26",
                        fill: "#FFD166"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 172c39-26 72-17 105 4s76 12 135-13v57H0z",
                        fill: "#F2C680"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M49 181c19-51 30-81 65-104",
                        fill: "none",
                        stroke: "#6C8651",
                        strokeWidth: "8",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M103 100c11-33 45-40 67-20 18 16 14 49-11 61-31 15-67-8-56-41z",
                        fill: "#D89555",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M158 84c20-12 38-4 40 9-15 2-23 0-38-4",
                        fill: "#F4B664",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M112 92c-5-22-1-39 13-53M121 82c1-24 9-41 23-50M132 78c7-21 18-33 34-36",
                        fill: "none",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 59,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M103 103c10 5 20 5 31 0-2 23-14 34-33 33",
                        fill: "#213A59",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M111 116l24 9M115 104l28 13",
                        stroke: "#FFF4D8",
                        strokeWidth: "4"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "171",
                        cy: "81",
                        r: "3",
                        fill: "#17324D"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M137 140l-4 20M151 139l6 19M127 161h12M153 159h12",
                        fill: "none",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M32 68q10-15 21 0M55 53q10-15 21 0",
                        fill: "none",
                        ...common,
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 53,
                columnNumber: 9
            }, this);
        case 'cave':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "196",
                        cy: "44",
                        r: "25",
                        fill: "#FFD166"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 196C21 117 48 46 112 35c64-11 110 63 128 161v24H0z",
                        fill: "#C9845D"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M54 199c5-74 26-111 70-111s65 39 68 111",
                        fill: "#203451",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M105 199c1-37 9-57 26-57s27 22 27 57",
                        fill: "#FFD166",
                        opacity: ".65"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M15 197c26-19 47-11 70 0s49 8 80-3 53-8 75 2v24H0z",
                        fill: "#E4A56F"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 74,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M80 58l11 15 18-8M168 67l-10 16 14 10",
                        fill: "none",
                        stroke: "#9D5F4A",
                        strokeWidth: "6"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 75,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "33",
                        cy: "50",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "54",
                        cy: "31",
                        r: "2",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 77,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "150",
                        cy: "28",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 69,
                columnNumber: 9
            }, this);
        case 'staff':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "190",
                        cy: "42",
                        r: "24",
                        fill: "#FFD166"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 84,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 90c39-23 76 19 120-2s81 13 120-4v136H0z",
                        fill: "#49AFC3"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M93 220c10-53 15-104 26-137 13 33 20 84 30 137z",
                        fill: "#F2C678"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 86,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 115c36-25 70 13 103-1M139 113c39-24 69 10 101-7M0 156c37-20 64 14 97-5M149 153c35-19 62 9 91-3",
                        fill: "none",
                        stroke: "#D9F7F5",
                        strokeWidth: "5"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M91 192c12-36 27-86 29-138 2-20-3-28-15-26-14 2-12 19 1 18",
                        fill: "none",
                        stroke: "#76513E",
                        strokeWidth: "7",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M38 50q10-14 20 0M62 66q10-14 20 0",
                        fill: "none",
                        ...common,
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M183 177l9-22 9 22M196 188l10-23 10 23",
                        fill: "#3C8C71",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 83,
                columnNumber: 9
            }, this);
        case 'lantern':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "120",
                        cy: "93",
                        r: "61",
                        fill: "#FFD166",
                        opacity: ".28"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 185c38-21 75-12 111 6s77 13 129-7v36H0z",
                        fill: "#725A78"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M102 46h36M111 46c0-14 18-14 18 0M95 72h50l-7 92H102z",
                        fill: "#FFB95C",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 98,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M104 82h32l-5 67h-22z",
                        fill: "#FFF1A8",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M109 117c11-8 18-16 19-26 11 16 7 34-5 45-8 7-17-8-14-19z",
                        fill: "#FF7A68"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M95 72l-13 15M145 72l13 15M102 164h36M110 164l-8 18M130 164l8 18",
                        fill: "none",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "47",
                        cy: "46",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 102,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "187",
                        cy: "67",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "202",
                        cy: "35",
                        r: "2",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 104,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M53 101q10-15 21 0M176 121q10-15 21 0",
                        fill: "none",
                        stroke: "#FFD166",
                        strokeWidth: "3"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 95,
                columnNumber: 9
            }, this);
        case 'stars':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 174c37-31 74-33 109-8 33 24 76 24 131-10v64H0z",
                        fill: "#C17C59"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 190c35-20 68-18 98 2s75 16 142-13v41H0z",
                        fill: "#E8A96F"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M177 27c-17 9-18 34-3 45 11 9 29 4 35-9-19 4-31-17-19-34-4-3-8-3-13-2z",
                        fill: "#FFD166",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 113,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M48 34l4 9 10 1-8 6 2 10-8-5-9 5 3-10-8-6 10-1zM113 57l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1zM77 95l3 6 7 1-5 5 1 7-6-4-6 4 2-7-6-5 7-1z",
                        fill: "#FFF1A8"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "27",
                        cy: "82",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "145",
                        cy: "25",
                        r: "3",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 116,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "219",
                        cy: "103",
                        r: "2",
                        fill: "#FFF9E9"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M34 174l17-43 17 43M42 154h18M181 169l12-32 13 32M187 153h13",
                        fill: "#3B735D",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, this);
        case 'quran':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "120",
                        cy: "91",
                        r: "65",
                        fill: "#FFD166",
                        opacity: ".25"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 124,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 182c41-24 76-10 111 8 36 18 77 12 129-9v39H0z",
                        fill: "#3C8F7C"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 125,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M35 87c33-13 59-4 85 17 26-21 52-30 85-17v83c-33-10-59-2-85 20-26-22-52-30-85-20z",
                        fill: "#FFF7D6",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M120 105v85M45 103c25-5 46 2 62 14M45 124c25-5 46 2 62 14M133 117c17-12 38-19 62-14M133 138c17-12 38-19 62-14",
                        fill: "none",
                        stroke: "#D5A65A",
                        strokeWidth: "3",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M120 70l5 11 12 2-9 8 2 12-10-6-11 6 3-12-9-8 12-2z",
                        fill: "#FFD166",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M63 63q8-12 17 0M172 57q8-12 17 0",
                        fill: "none",
                        stroke: "#FFD166",
                        strokeWidth: "3"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 129,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 123,
                columnNumber: 9
            }, this);
        case 'camel':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "190",
                        cy: "45",
                        r: "27",
                        fill: "#FFD166"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 168c37-26 69-27 101-9 38 21 78 20 139-9v70H0z",
                        fill: "#E6A86A"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M56 143c4-35 23-54 49-54 16 0 26 8 34 21 1-24 13-36 29-38 16-2 30 10 32 29l4 43h-19l-4-37c-2-10-9-16-18-15-12 1-13 20-10 52H79c1-16-3-24-12-24-8 0-13 8-11 23z",
                        fill: "#C88850",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M187 75c6-21 24-25 37-17l-8 19-17 7z",
                        fill: "#C88850",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "211",
                        cy: "65",
                        r: "2.5",
                        fill: "#17324D"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 139,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M84 143v37M104 143l4 37M166 142l-2 38M184 141l6 39M77 181h15M103 181h15M157 181h15M184 181h15",
                        fill: "none",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 140,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M27 158l15-40 16 40M34 142h17M209 160l10-29 10 29",
                        fill: "#46856C",
                        ...common
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                        lineNumber: 141,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 134,
                columnNumber: 9
            }, this);
        default:
            return null;
    }
}
function Illustration({ type, className = '', label = 'Quran story illustration' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 240 220",
        role: "img",
        "aria-label": label,
        className: className,
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "240",
                height: "220",
                rx: "30",
                fill: "#263A64"
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SceneContent, {
                type: type
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/output/nurquest/src/components/Illustrations.tsx",
        lineNumber: 151,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/JourneyMap.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "JourneyMap",
    ()=>JourneyMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs [app-ssr] (ecmascript) <export default as LockKeyhole>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/Illustrations.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const realmCopy = {
    explorers: {
        en: 'Valley of Little Wonders',
        bm: 'Lembah Keajaiban Kecil'
    },
    seekers: {
        en: 'Trail of Living Stories',
        bm: 'Jejak Kisah Kehidupan'
    },
    knights: {
        en: 'Citadel of Bright Minds',
        bm: 'Kota Minda Cemerlang'
    }
};
function JourneyMap({ levels, language, progress, onLevelSelect }) {
    const group = levels[0]?.ageGroup ?? 'explorers';
    const completedCount = levels.filter((level)=>progress.completedLevels[level.id] !== undefined).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "relative min-h-full overflow-hidden bg-[#F7EED5] px-4 pb-32 pt-6 sm:px-9",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0 opacity-30",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 800 1100",
                    className: "h-full w-full",
                    preserveAspectRatio: "xMidYMin slice",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M-50 110C140 20 223 143 410 72s294-12 450-83M-80 810c199-94 297 40 453-40s316-35 480-122",
                            fill: "none",
                            stroke: "#D7B878",
                            strokeWidth: "65",
                            opacity: ".22"
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "78",
                            cy: "350",
                            r: "46",
                            fill: "#A8D8C8"
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "727",
                            cy: "496",
                            r: "67",
                            fill: "#FFD59A"
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                            lineNumber: 23,
                            columnNumber: 60
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "relative mx-auto max-w-2xl",
                initial: {
                    opacity: 0,
                    y: 12
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-end justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1.5 text-xs font-black uppercase tracking-[.16em] text-teal",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                lineNumber: 30,
                                                columnNumber: 113
                                            }, this),
                                            language === 'en' ? 'Your journey' : 'Jelajah anda'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                        lineNumber: 30,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "font-display mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl",
                                        children: realmCopy[group][language]
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                        lineNumber: 31,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-sm font-bold text-ink/55",
                                        children: language === 'en' ? `${completedCount} of 5 quests explored` : `${completedCount} daripada 5 misi diterokai`
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                        lineNumber: 32,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "shrink-0 rounded-2xl border-2 border-ink bg-white px-3 py-2 text-center shadow-[0_4px_0_#17324D]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "font-display text-2xl font-semibold text-[#D89400]",
                                        children: Object.values(progress.completedLevels).reduce((sum, value)=>sum + value, 0)
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                        lineNumber: 35,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[9px] font-black uppercase tracking-wider text-ink/50",
                                        children: language === 'en' ? 'Stars' : 'Bintang'
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                        lineNumber: 36,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mt-8 space-y-8 pb-8 sm:space-y-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "pointer-events-none absolute left-1/2 top-12 h-[calc(100%-6rem)] w-32 -translate-x-1/2 overflow-visible",
                                viewBox: "0 0 128 720",
                                preserveAspectRatio: "none",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M64 0C122 75 8 135 64 210s57 136 0 210-55 137 0 210 34 72 0 90",
                                    fill: "none",
                                    stroke: "#17324D",
                                    strokeWidth: "9",
                                    strokeLinecap: "round",
                                    strokeDasharray: "2 23",
                                    opacity: ".24"
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            levels.map((level, index)=>{
                                const previous = levels[index - 1];
                                const unlocked = index === 0 || Boolean(previous && progress.completedLevels[previous.id]);
                                const stars = progress.completedLevels[level.id] ?? 0;
                                const alignRight = index % 2 === 1;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    className: `relative flex ${alignRight ? 'justify-end' : 'justify-start'}`,
                                    initial: {
                                        opacity: 0,
                                        x: alignRight ? 24 : -24
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        delay: index * .07
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        disabled: !unlocked,
                                        onClick: ()=>onLevelSelect(level),
                                        className: `group relative grid w-[84%] grid-cols-[92px_1fr] items-center gap-3 rounded-[1.6rem] border-2 p-3 text-left transition-all sm:w-[67%] ${unlocked ? 'btn-3d border-ink bg-white hover:bg-[#FFFDF6]' : 'border-ink/20 bg-[#DDD7C9] text-ink/45'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative overflow-hidden rounded-[1.15rem] border-2 border-ink/20 bg-night",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Illustration"], {
                                                        type: level.illustration,
                                                        className: `aspect-square h-full w-full object-cover ${unlocked ? '' : 'grayscale opacity-55'}`,
                                                        label: level.title[language]
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                        lineNumber: 65,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "absolute left-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-sun text-[11px] font-black",
                                                        children: level.order
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                        lineNumber: 66,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                lineNumber: 64,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0 py-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[9px] font-black uppercase tracking-[.13em] text-teal",
                                                        children: level.surahRef
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                        lineNumber: 69,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "font-display mt-1 text-lg font-semibold leading-tight sm:text-xl",
                                                        children: level.title[language]
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                        lineNumber: 70,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 line-clamp-2 text-[11px] font-bold leading-snug text-ink/55",
                                                        children: level.subtitle[language]
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                        lineNumber: 71,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-2 flex items-center justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex gap-0.5",
                                                                "aria-label": `${stars} stars`,
                                                                children: [
                                                                    1,
                                                                    2,
                                                                    3
                                                                ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                        size: 14,
                                                                        fill: star <= stars ? '#FFD166' : 'transparent',
                                                                        className: star <= stars ? 'text-[#C88600]' : 'text-ink/20'
                                                                    }, star, false, {
                                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                                        lineNumber: 74,
                                                                        columnNumber: 50
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                                lineNumber: 73,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `grid h-7 w-7 place-items-center rounded-full border-2 ${unlocked ? 'border-ink bg-teal text-white' : 'border-ink/30 bg-white/40'}`,
                                                                children: unlocked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                                    size: 13,
                                                                    fill: "currentColor"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                                    lineNumber: 77,
                                                                    columnNumber: 37
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__["LockKeyhole"], {
                                                                    size: 13
                                                                }, void 0, false, {
                                                                    fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                                    lineNumber: 77,
                                                                    columnNumber: 78
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                                lineNumber: 76,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                        lineNumber: 72,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                                lineNumber: 68,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                        lineNumber: 58,
                                        columnNumber: 17
                                    }, this)
                                }, level.id, false, {
                                    fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                                    lineNumber: 51,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/output/nurquest/src/components/JourneyMap.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/NurQuestApp.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "NurQuestApp",
    ()=>NurQuestApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$AgeSelectorModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/AgeSelectorModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$BadgesModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/BadgesModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$BottomNav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/BottomNav.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/Header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$JourneyMap$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/JourneyMap.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$ParentSummary$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/ParentSummary.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$QuizPlayer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/QuizPlayer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/data/badges.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$levels$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/data/levels.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/lib/storage.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function NurQuestApp() {
    const [isMounted, setIsMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultProgress"]);
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('journey');
    const [activeLevel, setActiveLevel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showAgeSelector, setShowAgeSelector] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let mounted = true;
        const storedProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadProgress"])();
        queueMicrotask(()=>{
            if (mounted) {
                setProgress(storedProgress);
                setShowAgeSelector(storedProgress.selectedAgeGroup === null);
                setIsMounted(true);
            }
        });
        return ()=>{
            mounted = false;
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!isMounted) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveProgress"])(progress);
    }, [
        isMounted,
        progress
    ]);
    function chooseAgeGroup(ageGroup) {
        setProgress((current)=>({
                ...current,
                selectedAgeGroup: ageGroup
            }));
        setShowAgeSelector(false);
        setView('journey');
    }
    function changeLanguage(language) {
        setProgress((current)=>({
                ...current,
                language
            }));
    }
    function completeLevel(level, score, stars) {
        setProgress((current)=>{
            const today = new Date().toISOString().slice(0, 10);
            const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
            const isNewCompletion = current.completedLevels[level.id] === undefined;
            const currentBest = current.completedLevels[level.id] ?? 0;
            let streak = current.streak;
            if (current.lastPlayedDate !== today) {
                streak = current.lastPlayedDate === yesterday ? current.streak + 1 : 1;
            }
            const earnedShield = current.lastPlayedDate !== today && streak > 0 && streak % 3 === 0;
            const xp = current.xp + (isNewCompletion ? level.xpReward : Math.round(level.xpReward / 5));
            const nextProgress = {
                ...current,
                xp,
                level: Math.floor(xp / 250) + 1,
                streak,
                istiqamahShields: current.istiqamahShields + (earnedShield ? 1 : 0),
                lastPlayedDate: today,
                completedLevels: {
                    ...current.completedLevels,
                    [level.id]: Math.max(currentBest, stars)
                },
                totalCorrectAnswers: current.totalCorrectAnswers + score,
                totalQuestionsAnswered: current.totalQuestionsAnswered + level.questions.length,
                lastScoreByTopic: {
                    ...current.lastScoreByTopic,
                    [level.title[current.language]]: score
                },
                unlockedBadges: current.unlockedBadges
            };
            return {
                ...nextProgress,
                unlockedBadges: (0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$badges$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUnlockedBadgeIds"])(nextProgress)
            };
        });
        setActiveLevel(null);
    }
    function resetDemo() {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resetProgress"])();
        setProgress(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultProgress"]);
        setView('journey');
        setActiveLevel(null);
        setShowAgeSelector(true);
    }
    if (!isMounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "app-shell bg-twilight grid place-items-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: "mx-auto grid h-16 w-16 place-items-center rounded-2xl border-2 border-white/50 bg-sun text-ink shadow-[0_5px_0_#17324D]",
                        animate: {
                            y: [
                                0,
                                -7,
                                0
                            ],
                            rotate: [
                                -2,
                                2,
                                -2
                            ]
                        },
                        transition: {
                            duration: 1.7,
                            repeat: Infinity
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                            size: 30
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                            lineNumber: 97,
                            columnNumber: 253
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-display mt-5 text-2xl font-semibold",
                        children: "NurQuest"
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                        lineNumber: 98,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1 text-[10px] font-black uppercase tracking-[.22em] text-sun",
                        children: "Gathering light..."
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                lineNumber: 96,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
            lineNumber: 95,
            columnNumber: 7
        }, this);
    }
    const currentLevels = progress.selectedAgeGroup ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$data$2f$levels$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLevelsForAgeGroup"])(progress.selectedAgeGroup) : [];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "app-shell paper-texture flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Header"], {
                progress: progress,
                language: progress.language,
                onLanguageChange: changeLanguage,
                onSwitchRealm: ()=>setShowAgeSelector(true)
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative min-h-0 flex-1 overflow-y-auto scrollbar-hide",
                children: [
                    view === 'journey' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$JourneyMap$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JourneyMap"], {
                        levels: currentLevels,
                        language: progress.language,
                        progress: progress,
                        onLevelSelect: setActiveLevel
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                        lineNumber: 111,
                        columnNumber: 32
                    }, this),
                    view === 'badges' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$BadgesModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BadgesModal"], {
                        language: progress.language,
                        progress: progress
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                        lineNumber: 112,
                        columnNumber: 31
                    }, this),
                    view === 'parents' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$ParentSummary$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ParentSummary"], {
                        language: progress.language,
                        progress: progress,
                        onReset: resetDemo
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                        lineNumber: 113,
                        columnNumber: 32
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$BottomNav$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BottomNav"], {
                activeView: view,
                language: progress.language,
                onViewChange: setView
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$AgeSelectorModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AgeSelectorModal"], {
                open: showAgeSelector,
                language: progress.language,
                onSelect: chooseAgeGroup,
                onClose: progress.selectedAgeGroup ? ()=>setShowAgeSelector(false) : undefined
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            activeLevel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$QuizPlayer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QuizPlayer"], {
                level: activeLevel,
                language: progress.language,
                onExit: ()=>setActiveLevel(null),
                onComplete: completeLevel
            }, void 0, false, {
                fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
                lineNumber: 122,
                columnNumber: 23
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/output/nurquest/src/components/NurQuestApp.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/ParentSummary.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ParentSummary",
    ()=>ParentSummary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.mjs [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2d$circuit$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BrainCircuit$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs [app-ssr] (ecmascript) <export default as BrainCircuit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-ssr] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs [app-ssr] (ecmascript) <export default as LockKeyhole>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.mjs [app-ssr] (ecmascript) <export default as Target>");
'use client';
;
;
;
;
function ParentSummary({ language, progress, onReset }) {
    const [confirmReset, setConfirmReset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const completed = Object.keys(progress.completedLevels).length;
    const accuracy = progress.totalQuestionsAnswered === 0 ? 0 : Math.round(progress.totalCorrectAnswers / progress.totalQuestionsAnswered * 100);
    const topicEntries = Object.entries(progress.lastScoreByTopic).slice(-3).reverse();
    const insight = completed === 0 ? language === 'en' ? 'Complete a first quest to unlock a personalised learning insight.' : 'Selesaikan misi pertama untuk membuka pandangan pembelajaran peribadi.' : accuracy >= 80 ? language === 'en' ? 'Strong recall this week. Ask your learner to retell one story in their own words to deepen understanding.' : 'Ingatan sangat baik minggu ini. Minta pelajar menceritakan semula satu kisah dengan kata-kata sendiri.' : language === 'en' ? 'Confidence is growing. Replaying one recent story will help turn new ideas into lasting memory.' : 'Keyakinan semakin meningkat. Mengulang satu kisah terkini membantu mengukuhkan ingatan.';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-full bg-[#F3F0E8] px-4 pb-32 pt-6 sm:px-9",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 12
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex items-center gap-1.5 text-xs font-black uppercase tracking-[.16em] text-teal",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 23,
                                    columnNumber: 111
                                }, this),
                                language === 'en' ? 'Grown-up view' : 'Paparan dewasa'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
                            children: language === 'en' ? 'Learning at a Glance' : 'Ringkasan Pembelajaran'
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 text-sm font-bold text-ink/55",
                            children: language === 'en' ? 'A calm summary, without rankings or pressure.' : 'Ringkasan tenang, tanpa kedudukan atau tekanan.'
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                    className: "mt-6 overflow-hidden rounded-[1.7rem] border-2 border-ink bg-night text-white shadow-[0_6px_0_#17324D]",
                    initial: {
                        opacity: 0,
                        y: 14
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        delay: .08
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative p-5 sm:p-7",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -right-8 -top-10 h-40 w-40 rounded-full bg-teal/25 blur-2xl"
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[.15em] text-sun",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2d$circuit$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BrainCircuit$3e$__["BrainCircuit"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                        lineNumber: 31,
                                        columnNumber: 188
                                    }, this),
                                    language === 'en' ? 'Smart weekly insight' : 'Pandangan pintar mingguan'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "relative mt-4 max-w-xl font-display text-xl font-medium leading-relaxed sm:text-2xl",
                                children: [
                                    "“",
                                    insight,
                                    "”"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "relative mt-4 flex items-center gap-2 text-[10px] font-bold text-white/55",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__["LockKeyhole"], {
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                        lineNumber: 33,
                                        columnNumber: 102
                                    }, this),
                                    language === 'en' ? 'Calculated on this device from gameplay only.' : 'Dikira pada peranti ini daripada aktiviti permainan sahaja.'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4",
                    children: [
                        {
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"],
                            value: String(completed),
                            en: 'Quests done',
                            bm: 'Misi selesai',
                            color: 'bg-[#D8F3E9]'
                        },
                        {
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
                            value: `${accuracy}%`,
                            en: 'Accuracy',
                            bm: 'Ketepatan',
                            color: 'bg-[#FFF0C9]'
                        },
                        {
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
                            value: String(progress.streak),
                            en: 'Day streak',
                            bm: 'Hari berturut',
                            color: 'bg-[#FFE0DC]'
                        },
                        {
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"],
                            value: String(progress.istiqamahShields),
                            en: 'Shields',
                            bm: 'Perisai',
                            color: 'bg-[#E4E0FA]'
                        }
                    ].map(({ icon: Icon, value, en, bm, color }, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: `rounded-2xl border-2 border-ink/15 p-4 ${color}`,
                            initial: {
                                opacity: 0,
                                y: 12
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .12 + index * .04
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    size: 19,
                                    className: "text-ink/55"
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 45,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-display mt-2 text-3xl font-semibold",
                                    children: value
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 46,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[9px] font-black uppercase tracking-[.12em] text-ink/45",
                                    children: language === 'en' ? en : bm
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 47,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, en, true, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 44,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "soft-card mt-5 p-5 sm:p-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-display text-xl font-semibold",
                                            children: language === 'en' ? 'Recent story recall' : 'Ingatan kisah terkini'
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                            lineNumber: 55,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-bold text-ink/50",
                                            children: language === 'en' ? 'Latest score by quest' : 'Skor terkini mengikut misi'
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                            lineNumber: 56,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 54,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                    size: 23,
                                    className: "text-teal"
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-5 space-y-4",
                            children: topicEntries.length > 0 ? topicEntries.map(([topic, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-1.5 flex justify-between gap-4 text-xs font-extrabold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "truncate",
                                                    children: topic
                                                }, void 0, false, {
                                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                                    lineNumber: 63,
                                                    columnNumber: 91
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        value,
                                                        "/3"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                                    lineNumber: 63,
                                                    columnNumber: 132
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                            lineNumber: 63,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-3 overflow-hidden rounded-full border-2 border-ink/15 bg-[#ECE8DC]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                className: "h-full bg-teal",
                                                initial: {
                                                    width: 0
                                                },
                                                animate: {
                                                    width: `${value / 3 * 100}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                                lineNumber: 64,
                                                columnNumber: 103
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                            lineNumber: 64,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, topic, true, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 62,
                                    columnNumber: 15
                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "rounded-xl border-2 border-dashed border-ink/15 p-5 text-center text-xs font-bold text-ink/45",
                                children: language === 'en' ? 'Recent scores will appear here after a quest.' : 'Skor terkini akan muncul selepas satu misi.'
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                lineNumber: 66,
                                columnNumber: 18
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "mt-5 rounded-2xl border-2 border-coral/25 bg-[#FFF2EF] p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-display text-lg font-semibold",
                            children: language === 'en' ? 'Demo controls' : 'Kawalan demo'
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 text-xs font-bold leading-relaxed text-ink/55",
                            children: language === 'en' ? 'Clear this device’s saved progress and return to onboarding.' : 'Kosongkan kemajuan pada peranti ini dan kembali ke pengenalan.'
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this),
                        !confirmReset ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setConfirmReset(true),
                            className: "mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-coral bg-white px-4 py-2.5 text-xs font-black text-[#A43D35]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 74,
                                    columnNumber: 209
                                }, this),
                                "Reset Demo Progress"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 74,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-4 flex flex-wrap items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mr-1 text-xs font-black",
                                    children: language === 'en' ? 'Are you sure?' : 'Adakah anda pasti?'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onReset,
                                    className: "rounded-xl border-2 border-ink bg-coral px-4 py-2 text-xs font-black text-white",
                                    children: language === 'en' ? 'Yes, reset' : 'Ya, set semula'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setConfirmReset(false),
                                    className: "rounded-xl border-2 border-ink/20 bg-white px-4 py-2 text-xs font-black",
                                    children: language === 'en' ? 'Cancel' : 'Batal'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                                    lineNumber: 79,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
            lineNumber: 21,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/output/nurquest/src/components/ParentSummary.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/components/QuizPlayer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QuizPlayer",
    ()=>QuizPlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/canvas-confetti/dist/confetti.module.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lightbulb.mjs [app-ssr] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/components/Illustrations.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$speech$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/output/nurquest/src/lib/speech.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const emptyAnswer = {
    selectedIndex: null,
    isCorrect: null,
    showHint: false
};
function QuizPlayer({ level, language, onExit, onComplete }) {
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('intro');
    const [questionIndex, setQuestionIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [score, setScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [answer, setAnswer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(emptyAnswer);
    const question = level.questions[questionIndex];
    const stars = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>score === 3 ? 3 : score === 2 ? 2 : 1, [
        score
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (phase === 'result') {
            const colors = [
                '#FFD166',
                '#22A699',
                '#FF7A68',
                '#FFFFFF'
            ];
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
                particleCount: 80,
                spread: 72,
                origin: {
                    y: .62
                },
                colors,
                disableForReducedMotion: true
            });
        }
        return ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$speech$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stopSpeech"])();
    }, [
        phase
    ]);
    function chooseAnswer(index) {
        if (answer.selectedIndex !== null) return;
        const correct = index === question.correctIndex;
        setAnswer({
            selectedIndex: index,
            isCorrect: correct,
            showHint: false
        });
        if (correct) setScore((value)=>value + 1);
    }
    function continueQuiz() {
        if (questionIndex === level.questions.length - 1) {
            setPhase('result');
            return;
        }
        setQuestionIndex((value)=>value + 1);
        setAnswer(emptyAnswer);
    }
    function replay() {
        setPhase('intro');
        setQuestionIndex(0);
        setScore(0);
        setAnswer(emptyAnswer);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute inset-0 z-40 overflow-y-auto bg-twilight scrollbar-hide",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-night/70 px-4 py-3 text-white backdrop-blur-lg sm:px-7",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onExit,
                        className: "grid h-10 w-10 place-items-center rounded-full border-2 border-white/25 bg-white/10 hover:bg-white/20",
                        "aria-label": language === 'en' ? 'Leave quest' : 'Keluar misi',
                        children: phase === 'intro' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                            lineNumber: 56,
                            columnNumber: 32
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                            lineNumber: 56,
                            columnNumber: 50
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 px-3 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-display truncate text-sm font-semibold sm:text-base",
                                children: level.title[language]
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[9px] font-black uppercase tracking-[.18em] text-sun",
                                children: level.surahRef
                            }, void 0, false, {
                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-black text-sun",
                        children: [
                            "+",
                            level.xpReward,
                            " XP"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                mode: "wait",
                children: [
                    phase === 'intro' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].main, {
                        className: "mx-auto flex min-h-[calc(100%-66px)] max-w-2xl items-center p-4 py-8 sm:p-8",
                        initial: {
                            opacity: 0,
                            y: 18
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        exit: {
                            opacity: 0,
                            y: -15
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            className: "w-full overflow-hidden rounded-[2rem] border-2 border-ink bg-cream shadow-[0_9px_0_#17324D]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative h-64 overflow-hidden bg-night sm:h-80",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Illustration"], {
                                            type: level.illustration,
                                            className: "h-full w-full",
                                            label: level.title[language]
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 70,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent"
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 71,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute left-5 top-5 rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-black uppercase tracking-wider",
                                            children: [
                                                language === 'en' ? 'Story stop' : 'Hentian kisah',
                                                " ",
                                                level.order
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 72,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 69,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative -mt-4 p-6 pt-0 sm:p-8 sm:pt-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                            size: 25,
                                            className: "mb-3 text-teal"
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 75,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl",
                                            children: level.title[language]
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 76,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-sm font-extrabold text-coral",
                                            children: level.subtitle[language]
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 77,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-[15px] font-bold leading-7 text-ink/75 sm:text-base",
                                            children: level.storyIntro[language]
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 78,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 grid gap-3 sm:grid-cols-[auto_1fr]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$lib$2f$speech$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["speakText"])(level.storyIntro[language], language),
                                                    className: "btn-3d flex items-center justify-center gap-2 bg-white px-5 py-3.5 text-sm font-black",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                            size: 19
                                                        }, void 0, false, {
                                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                            lineNumber: 81,
                                                            columnNumber: 21
                                                        }, this),
                                                        language === 'en' ? 'Read aloud' : 'Baca kuat'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setPhase('question'),
                                                    className: "btn-3d flex items-center justify-center gap-2 bg-teal px-6 py-3.5 text-sm font-black text-white",
                                                    children: [
                                                        language === 'en' ? 'Start 3-question quest' : 'Mulakan misi 3 soalan',
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            size: 19
                                                        }, void 0, false, {
                                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                            lineNumber: 84,
                                                            columnNumber: 93
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 83,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 79,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 74,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                            lineNumber: 68,
                            columnNumber: 13
                        }, this)
                    }, "intro", false, {
                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                        lineNumber: 67,
                        columnNumber: 11
                    }, this),
                    phase === 'question' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].main, {
                        className: "mx-auto min-h-[calc(100%-66px)] max-w-2xl p-4 py-7 sm:p-8",
                        initial: {
                            opacity: 0,
                            x: 22
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        exit: {
                            opacity: 0,
                            x: -22
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-black uppercase tracking-wider",
                                        children: [
                                            language === 'en' ? 'Question' : 'Soalan',
                                            " ",
                                            questionIndex + 1,
                                            "/3"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-1 gap-1.5",
                                        children: level.questions.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `h-2 flex-1 rounded-full border border-white/20 ${index <= questionIndex ? 'bg-sun' : 'bg-white/15'}`
                                            }, item.id, false, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 97,
                                                columnNumber: 55
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 96,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "mt-5 rounded-[2rem] border-2 border-ink bg-cream p-5 shadow-[0_9px_0_#17324D] sm:p-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "hidden h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-ink sm:block",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$output$2f$nurquest$2f$src$2f$components$2f$Illustrations$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Illustration"], {
                                                    type: level.illustration,
                                                    className: "h-full w-full"
                                                }, void 0, false, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 103,
                                                    columnNumber: 117
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 103,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[10px] font-black uppercase tracking-[.16em] text-teal",
                                                        children: language === 'en' ? 'Think & choose' : 'Fikir & pilih'
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 105,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "font-display mt-2 text-2xl font-semibold leading-tight sm:text-3xl",
                                                        children: question.prompt[language]
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 106,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 104,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 grid gap-3",
                                        children: question.options.map((option, index)=>{
                                            const selected = answer.selectedIndex === index;
                                            const correctOption = answer.selectedIndex !== null && index === question.correctIndex;
                                            const wrongSelected = selected && answer.isCorrect === false;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                type: "button",
                                                disabled: answer.selectedIndex !== null,
                                                onClick: ()=>chooseAnswer(index),
                                                whileTap: answer.selectedIndex === null ? {
                                                    scale: .985
                                                } : undefined,
                                                className: `flex min-h-14 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition-colors sm:text-base ${correctOption ? 'border-[#187D68] bg-[#CEF5E8]' : wrongSelected ? 'border-[#C64C42] bg-[#FFE0DC]' : 'border-ink/20 bg-white hover:border-ink/55'}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `grid h-8 w-8 shrink-0 place-items-center rounded-xl border-2 text-xs font-black ${correctOption ? 'border-[#187D68] bg-teal text-white' : wrongSelected ? 'border-[#C64C42] bg-coral text-white' : 'border-ink/25 bg-cream'}`,
                                                        children: correctOption ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                            size: 16
                                                        }, void 0, false, {
                                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                            lineNumber: 124,
                                                            columnNumber: 281
                                                        }, this) : String.fromCharCode(65 + index)
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 124,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: option[language]
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 125,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, option.en, true, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 116,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this),
                                    answer.selectedIndex === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-5 flex justify-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setAnswer((value)=>({
                                                            ...value,
                                                            showHint: !value.showHint
                                                        })),
                                                className: "flex items-center gap-2 rounded-full border-2 border-ink/20 bg-white px-4 py-2 text-xs font-black text-ink/65 hover:border-ink/50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                        size: 16,
                                                        className: "text-[#D89400]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 134,
                                                        columnNumber: 21
                                                    }, this),
                                                    answer.showHint ? language === 'en' ? 'Hide hint' : 'Tutup petunjuk' : language === 'en' ? 'Need a hint?' : 'Perlu petunjuk?'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 133,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                children: answer.showHint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                                    className: "absolute mt-12 max-w-sm rounded-xl border-2 border-ink bg-sun px-4 py-2 text-center text-xs font-bold shadow-[0_3px_0_#17324D]",
                                                    initial: {
                                                        opacity: 0,
                                                        y: -5
                                                    },
                                                    animate: {
                                                        opacity: 1,
                                                        y: 0
                                                    },
                                                    exit: {
                                                        opacity: 0
                                                    },
                                                    children: question.hint[language]
                                                }, void 0, false, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 136,
                                                    columnNumber: 56
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 136,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 132,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: `mt-5 rounded-2xl border-2 p-4 ${answer.isCorrect ? 'border-[#187D68] bg-[#E0F8F0]' : 'border-[#D4685D] bg-[#FFF0ED]'}`,
                                        initial: {
                                            opacity: 0,
                                            y: 8
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `grid h-9 w-9 shrink-0 place-items-center rounded-xl ${answer.isCorrect ? 'bg-teal text-white' : 'bg-coral text-white'}`,
                                                        children: answer.isCorrect ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                            size: 19
                                                        }, void 0, false, {
                                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                            lineNumber: 141,
                                                            columnNumber: 180
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                            size: 19
                                                        }, void 0, false, {
                                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                            lineNumber: 141,
                                                            columnNumber: 205
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-display text-lg font-semibold",
                                                                children: answer.isCorrect ? language === 'en' ? 'Brilliant!' : 'Cemerlang!' : language === 'en' ? 'Good try — now you know!' : 'Cubaan yang baik — kini anda tahu!'
                                                            }, void 0, false, {
                                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                                lineNumber: 143,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-xs font-bold leading-relaxed text-ink/65",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: language === 'en' ? 'Fun fact: ' : 'Fakta menarik: '
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                                        lineNumber: 144,
                                                                        columnNumber: 89
                                                                    }, this),
                                                                    question.funFact[language]
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                                lineNumber: 144,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 140,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: continueQuiz,
                                                className: "btn-3d mt-4 flex w-full items-center justify-center gap-2 bg-teal px-5 py-3 text-sm font-black text-white",
                                                children: [
                                                    questionIndex === 2 ? language === 'en' ? 'See my result' : 'Lihat keputusan' : language === 'en' ? 'Next question' : 'Soalan seterusnya',
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        size: 18
                                                    }, void 0, false, {
                                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                        lineNumber: 148,
                                                        columnNumber: 164
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 147,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 139,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this)
                        ]
                    }, `question-${question.id}`, true, {
                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this),
                    phase === 'result' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].main, {
                        className: "mx-auto flex min-h-[calc(100%-66px)] max-w-xl items-center p-4 py-8 sm:p-8",
                        initial: {
                            opacity: 0,
                            scale: .94
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            className: "w-full rounded-[2rem] border-2 border-ink bg-cream p-6 text-center shadow-[0_9px_0_#17324D] sm:p-9",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-ink bg-sun shadow-[0_5px_0_#17324D]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        size: 42
                                    }, void 0, false, {
                                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                        lineNumber: 159,
                                        columnNumber: 139
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 159,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-5 block text-[10px] font-black uppercase tracking-[.2em] text-teal",
                                    children: language === 'en' ? 'Quest complete' : 'Misi selesai'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 160,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-display mt-2 text-4xl font-semibold tracking-tight",
                                    children: language === 'en' ? 'Light gathered!' : 'Cahaya dikumpul!'
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 161,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm font-bold text-ink/60",
                                    children: language === 'en' ? `You answered ${score} of 3 correctly.` : `Anda menjawab ${score} daripada 3 dengan betul.`
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 162,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "my-6 flex justify-center gap-2",
                                    children: [
                                        1,
                                        2,
                                        3
                                    ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                            initial: {
                                                opacity: 0,
                                                y: 15,
                                                rotate: -15
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0,
                                                rotate: 0
                                            },
                                            transition: {
                                                delay: .15 + star * .12,
                                                type: 'spring'
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                size: 52,
                                                fill: star <= stars ? '#FFD166' : '#E2DDD0',
                                                className: star <= stars ? 'text-[#BC7A00]' : 'text-ink/15',
                                                strokeWidth: 2.2
                                            }, void 0, false, {
                                                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                lineNumber: 164,
                                                columnNumber: 210
                                            }, this)
                                        }, star, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 164,
                                            columnNumber: 42
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 163,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-2xl border-2 border-ink/15 bg-white p-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "font-display text-2xl font-semibold text-teal",
                                                    children: [
                                                        "+",
                                                        level.xpReward
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 167,
                                                    columnNumber: 82
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[9px] font-black uppercase tracking-wider text-ink/45",
                                                    children: "XP"
                                                }, void 0, false, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 167,
                                                    columnNumber: 168
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 167,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-2xl border-2 border-ink/15 bg-white p-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "font-display text-2xl font-semibold text-coral",
                                                    children: [
                                                        stars,
                                                        "/3"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 82
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[9px] font-black uppercase tracking-wider text-ink/45",
                                                    children: language === 'en' ? 'Stars' : 'Bintang'
                                                }, void 0, false, {
                                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 161
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 168,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 166,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>onComplete(level, score, stars),
                                    className: "btn-3d mt-5 flex w-full items-center justify-center gap-2 bg-teal px-5 py-3.5 text-sm font-black text-white",
                                    children: [
                                        language === 'en' ? 'Continue journey' : 'Teruskan jelajah',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 170,
                                            columnNumber: 266
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 170,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: replay,
                                    className: "mt-4 inline-flex items-center gap-2 text-xs font-black text-ink/55 hover:text-ink",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            size: 15
                                        }, void 0, false, {
                                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                            lineNumber: 171,
                                            columnNumber: 148
                                        }, this),
                                        language === 'en' ? 'Play this quest again' : 'Main semula misi ini'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                                    lineNumber: 171,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                            lineNumber: 158,
                            columnNumber: 13
                        }, this)
                    }, "result", false, {
                        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                        lineNumber: 157,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/output/nurquest/src/components/QuizPlayer.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
}),"[project]/output/nurquest/src/data/badges.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "badges",
    ()=>badges,
    "getUnlockedBadgeIds",
    ()=>getUnlockedBadgeIds
]);
const badges = [
    {
        id: 'first-light',
        title: {
            en: 'First Light',
            bm: 'Cahaya Pertama'
        },
        description: {
            en: 'Your first quest is complete.',
            bm: 'Misi pertama anda selesai.'
        },
        icon: 'star',
        conditionText: {
            en: 'Complete 1 level',
            bm: 'Selesaikan 1 tahap'
        }
    },
    {
        id: 'bright-heart',
        title: {
            en: 'Bright Heart',
            bm: 'Hati Bercahaya'
        },
        description: {
            en: 'Kind learning, three times over.',
            bm: 'Belajar dengan baik sebanyak tiga kali.'
        },
        icon: 'heart',
        conditionText: {
            en: 'Complete 3 levels',
            bm: 'Selesaikan 3 tahap'
        }
    },
    {
        id: 'streak-spark',
        title: {
            en: 'Streak Spark',
            bm: 'Sinar Berturut'
        },
        description: {
            en: 'Your learning lantern stays bright.',
            bm: 'Tanglung pembelajaran terus bersinar.'
        },
        icon: 'flame',
        conditionText: {
            en: 'Reach a 3-day streak',
            bm: 'Capai 3 hari berturut-turut'
        }
    },
    {
        id: 'steady-shield',
        title: {
            en: 'Steady Shield',
            bm: 'Perisai Istiqamah'
        },
        description: {
            en: 'Consistency makes you strong.',
            bm: 'Istiqamah menjadikan anda kuat.'
        },
        icon: 'shield',
        conditionText: {
            en: 'Earn an Istiqamah shield',
            bm: 'Dapatkan perisai Istiqamah'
        }
    },
    {
        id: 'wisdom-seeker',
        title: {
            en: 'Wisdom Seeker',
            bm: 'Pencari Hikmah'
        },
        description: {
            en: 'Five stories are now in your heart.',
            bm: 'Lima kisah kini dalam ingatan anda.'
        },
        icon: 'award',
        conditionText: {
            en: 'Complete 5 levels',
            bm: 'Selesaikan 5 tahap'
        }
    },
    {
        id: 'perfect-moon',
        title: {
            en: 'Perfect Moon',
            bm: 'Bulan Sempurna'
        },
        description: {
            en: 'A perfect three-star quest.',
            bm: 'Misi tiga bintang yang sempurna.'
        },
        icon: 'moon',
        conditionText: {
            en: 'Score 3 stars',
            bm: 'Dapatkan 3 bintang'
        }
    }
];
function getUnlockedBadgeIds(progress) {
    const completed = Object.keys(progress.completedLevels).length;
    const perfect = Object.values(progress.completedLevels).some((stars)=>stars === 3);
    return badges.filter((badge)=>{
        if (badge.id === 'first-light') return completed >= 1;
        if (badge.id === 'bright-heart') return completed >= 3;
        if (badge.id === 'streak-spark') return progress.streak >= 3;
        if (badge.id === 'steady-shield') return progress.istiqamahShields >= 1;
        if (badge.id === 'wisdom-seeker') return completed >= 5;
        return perfect;
    }).map((badge)=>badge.id);
}
}),"[project]/output/nurquest/src/data/levels.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getLevelsForAgeGroup",
    ()=>getLevelsForAgeGroup,
    "levels",
    ()=>levels
]);
const levels = [
    {
        id: 'explorers-elephant',
        ageGroup: 'explorers',
        order: 1,
        title: {
            en: 'The Gentle Giants',
            bm: 'Gergasi yang Lembut'
        },
        subtitle: {
            en: 'A tiny bird, a big lesson',
            bm: 'Burung kecil, pengajaran besar'
        },
        surahRef: 'Surah Al-Fil',
        illustration: 'elephant',
        xpReward: 50,
        storyIntro: {
            en: 'An army came with mighty elephants. Allah protected the Kaabah with small birds carrying little stones.',
            bm: 'Sebuah tentera datang bersama gajah yang besar. Allah melindungi Kaabah dengan burung kecil yang membawa batu-batu kecil.'
        },
        questions: [
            {
                id: 'ee-1',
                prompt: {
                    en: 'Which big animal came with the army?',
                    bm: 'Haiwan besar apa yang datang bersama tentera?'
                },
                options: [
                    {
                        en: 'Elephant',
                        bm: 'Gajah'
                    },
                    {
                        en: 'Fish',
                        bm: 'Ikan'
                    },
                    {
                        en: 'Cat',
                        bm: 'Kucing'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It has a long trunk.',
                    bm: 'Ia mempunyai belalai yang panjang.'
                },
                funFact: {
                    en: 'Al-Fil means “The Elephant”.',
                    bm: 'Al-Fil bermaksud “Gajah”.'
                }
            },
            {
                id: 'ee-2',
                prompt: {
                    en: 'Who protected the Kaabah?',
                    bm: 'Siapakah yang melindungi Kaabah?'
                },
                options: [
                    {
                        en: 'The army',
                        bm: 'Tentera'
                    },
                    {
                        en: 'Allah',
                        bm: 'Allah'
                    },
                    {
                        en: 'A king',
                        bm: 'Seorang raja'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'The One who created everything.',
                    bm: 'Yang mencipta segala-galanya.'
                },
                funFact: {
                    en: 'The Kaabah is in Makkah.',
                    bm: 'Kaabah terletak di Makkah.'
                }
            },
            {
                id: 'ee-3',
                prompt: {
                    en: 'What did the little birds carry?',
                    bm: 'Apakah yang dibawa oleh burung-burung kecil?'
                },
                options: [
                    {
                        en: 'Flowers',
                        bm: 'Bunga'
                    },
                    {
                        en: 'Leaves',
                        bm: 'Daun'
                    },
                    {
                        en: 'Little stones',
                        bm: 'Batu-batu kecil'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'They were small and hard.',
                    bm: 'Ia kecil dan keras.'
                },
                funFact: {
                    en: 'Small helpers can do important things.',
                    bm: 'Pembantu kecil boleh melakukan perkara penting.'
                }
            }
        ]
    },
    {
        id: 'explorers-whale',
        ageGroup: 'explorers',
        order: 2,
        title: {
            en: 'The Whale in the Deep',
            bm: 'Ikan Besar di Laut Dalam'
        },
        subtitle: {
            en: 'A prayer in the darkness',
            bm: 'Doa dalam kegelapan'
        },
        surahRef: 'Surah Al-Anbiya 21:87',
        illustration: 'whale',
        xpReward: 50,
        storyIntro: {
            en: 'Prophet Yunus was safe inside a great sea creature. He remembered Allah and made a sincere prayer.',
            bm: 'Nabi Yunus selamat di dalam perut seekor makhluk laut yang besar. Baginda mengingati Allah dan berdoa dengan ikhlas.'
        },
        questions: [
            {
                id: 'ew-1',
                prompt: {
                    en: 'Where was Prophet Yunus?',
                    bm: 'Di manakah Nabi Yunus berada?'
                },
                options: [
                    {
                        en: 'In a cave',
                        bm: 'Di dalam gua'
                    },
                    {
                        en: 'In a great fish',
                        bm: 'Di dalam ikan besar'
                    },
                    {
                        en: 'On a hill',
                        bm: 'Di atas bukit'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'It swims in the sea.',
                    bm: 'Ia berenang di laut.'
                },
                funFact: {
                    en: 'Yunus is also called Dhun-Nun, companion of the fish.',
                    bm: 'Yunus juga digelar Dhun-Nun, sahabat ikan.'
                }
            },
            {
                id: 'ew-2',
                prompt: {
                    en: 'What did Yunus do in the darkness?',
                    bm: 'Apakah yang dilakukan oleh Yunus dalam kegelapan?'
                },
                options: [
                    {
                        en: 'He prayed',
                        bm: 'Baginda berdoa'
                    },
                    {
                        en: 'He played',
                        bm: 'Baginda bermain'
                    },
                    {
                        en: 'He slept',
                        bm: 'Baginda tidur'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'He spoke to Allah.',
                    bm: 'Baginda berbicara kepada Allah.'
                },
                funFact: {
                    en: 'We can pray wherever we are.',
                    bm: 'Kita boleh berdoa di mana sahaja.'
                }
            },
            {
                id: 'ew-3',
                prompt: {
                    en: 'Allah is always…',
                    bm: 'Allah sentiasa…'
                },
                options: [
                    {
                        en: 'Near',
                        bm: 'Dekat'
                    },
                    {
                        en: 'Tired',
                        bm: 'Penat'
                    },
                    {
                        en: 'Lost',
                        bm: 'Sesat'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'Allah hears every prayer.',
                    bm: 'Allah mendengar setiap doa.'
                },
                funFact: {
                    en: 'No darkness can hide a sincere prayer.',
                    bm: 'Kegelapan tidak dapat menyembunyikan doa yang ikhlas.'
                }
            }
        ]
    },
    {
        id: 'explorers-ark',
        ageGroup: 'explorers',
        order: 3,
        title: {
            en: 'The Ark and the Rain',
            bm: 'Bahtera dan Hujan'
        },
        subtitle: {
            en: 'Trust through every wave',
            bm: 'Percaya mengharungi ombak'
        },
        surahRef: 'Surah Hud 11:37',
        illustration: 'ark',
        xpReward: 50,
        storyIntro: {
            en: 'Allah guided Prophet Nuh to build a strong ark. The believers and animals travelled safely over the waves.',
            bm: 'Allah membimbing Nabi Nuh membina sebuah bahtera yang kukuh. Orang beriman dan haiwan belayar dengan selamat di atas ombak.'
        },
        questions: [
            {
                id: 'ea-1',
                prompt: {
                    en: 'What did Prophet Nuh build?',
                    bm: 'Apakah yang dibina oleh Nabi Nuh?'
                },
                options: [
                    {
                        en: 'An ark',
                        bm: 'Sebuah bahtera'
                    },
                    {
                        en: 'A tower',
                        bm: 'Sebuah menara'
                    },
                    {
                        en: 'A road',
                        bm: 'Sebuah jalan'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It floats on water.',
                    bm: 'Ia terapung di atas air.'
                },
                funFact: {
                    en: 'An ark is a very large boat.',
                    bm: 'Bahtera ialah kapal yang sangat besar.'
                }
            },
            {
                id: 'ea-2',
                prompt: {
                    en: 'What fell from the sky?',
                    bm: 'Apakah yang turun dari langit?'
                },
                options: [
                    {
                        en: 'Sand',
                        bm: 'Pasir'
                    },
                    {
                        en: 'Rain',
                        bm: 'Hujan'
                    },
                    {
                        en: 'Leaves',
                        bm: 'Daun'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'It makes puddles.',
                    bm: 'Ia membuat lopak.'
                },
                funFact: {
                    en: 'Rain is a blessing that helps plants grow.',
                    bm: 'Hujan ialah rahmat yang membantu tumbuhan hidup.'
                }
            },
            {
                id: 'ea-3',
                prompt: {
                    en: 'The animals entered the ark in…',
                    bm: 'Haiwan memasuki bahtera secara…'
                },
                options: [
                    {
                        en: 'Pairs',
                        bm: 'Berpasangan'
                    },
                    {
                        en: 'Circles',
                        bm: 'Bulatan'
                    },
                    {
                        en: 'Teams of ten',
                        bm: 'Kumpulan sepuluh'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'Two together.',
                    bm: 'Dua bersama.'
                },
                funFact: {
                    en: 'The Quran tells us the ark sailed under Allah’s care.',
                    bm: 'Al-Quran menceritakan bahtera itu belayar dalam jagaan Allah.'
                }
            }
        ]
    },
    {
        id: 'explorers-stars',
        ageGroup: 'explorers',
        order: 4,
        title: {
            en: 'The Sky Full of Signs',
            bm: 'Langit Penuh Tanda'
        },
        subtitle: {
            en: 'Look, wonder, remember',
            bm: 'Lihat, kagum, ingat'
        },
        surahRef: 'Surah Al-Anam 6:97',
        illustration: 'stars',
        xpReward: 50,
        storyIntro: {
            en: 'Allah made the sun, moon and sparkling stars. They help us notice the beauty and order of creation.',
            bm: 'Allah mencipta matahari, bulan dan bintang yang berkelipan. Semuanya membantu kita melihat keindahan dan aturan ciptaan.'
        },
        questions: [
            {
                id: 'es-1',
                prompt: {
                    en: 'What twinkles at night?',
                    bm: 'Apakah yang berkelipan pada waktu malam?'
                },
                options: [
                    {
                        en: 'Stars',
                        bm: 'Bintang'
                    },
                    {
                        en: 'Shoes',
                        bm: 'Kasut'
                    },
                    {
                        en: 'Books',
                        bm: 'Buku'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'Look high in the sky.',
                    bm: 'Lihat tinggi di langit.'
                },
                funFact: {
                    en: 'Travellers once used stars to find their way.',
                    bm: 'Pengembara dahulu menggunakan bintang untuk mencari arah.'
                }
            },
            {
                id: 'es-2',
                prompt: {
                    en: 'Who created the sky?',
                    bm: 'Siapakah yang mencipta langit?'
                },
                options: [
                    {
                        en: 'People',
                        bm: 'Manusia'
                    },
                    {
                        en: 'Allah',
                        bm: 'Allah'
                    },
                    {
                        en: 'Birds',
                        bm: 'Burung'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'The Creator of all things.',
                    bm: 'Pencipta segala sesuatu.'
                },
                funFact: {
                    en: 'The sky is one of Allah’s many signs.',
                    bm: 'Langit ialah salah satu daripada banyak tanda kebesaran Allah.'
                }
            },
            {
                id: 'es-3',
                prompt: {
                    en: 'We see the crescent…',
                    bm: 'Kita melihat anak bulan di…'
                },
                options: [
                    {
                        en: 'In the ocean',
                        bm: 'Dalam laut'
                    },
                    {
                        en: 'Underground',
                        bm: 'Bawah tanah'
                    },
                    {
                        en: 'In the sky',
                        bm: 'Di langit'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'It appears above us.',
                    bm: 'Ia kelihatan di atas kita.'
                },
                funFact: {
                    en: 'The Islamic calendar follows the moon.',
                    bm: 'Takwim Islam mengikut peredaran bulan.'
                }
            }
        ]
    },
    {
        id: 'explorers-lantern',
        ageGroup: 'explorers',
        order: 5,
        title: {
            en: 'The Little Lantern',
            bm: 'Tanglung Kecil'
        },
        subtitle: {
            en: 'Good words glow',
            bm: 'Kata-kata baik bersinar'
        },
        surahRef: 'Surah Ibrahim 14:24',
        illustration: 'lantern',
        xpReward: 50,
        storyIntro: {
            en: 'A good word is like a healthy tree with strong roots and high branches. Kind words bring light to others.',
            bm: 'Kata yang baik seperti pokok yang subur, akarnya kuat dan dahannya tinggi. Kata-kata baik membawa cahaya kepada orang lain.'
        },
        questions: [
            {
                id: 'el-1',
                prompt: {
                    en: 'Which is a good word?',
                    bm: 'Yang manakah kata yang baik?'
                },
                options: [
                    {
                        en: 'Thank you',
                        bm: 'Terima kasih'
                    },
                    {
                        en: 'Go away',
                        bm: 'Pergi sana'
                    },
                    {
                        en: 'I will not share',
                        bm: 'Saya tidak mahu berkongsi'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It shows gratitude.',
                    bm: 'Ia menunjukkan rasa syukur.'
                },
                funFact: {
                    en: 'Saying “Alhamdulillah” is a beautiful way to give thanks.',
                    bm: 'Menyebut “Alhamdulillah” ialah cara yang indah untuk bersyukur.'
                }
            },
            {
                id: 'el-2',
                prompt: {
                    en: 'Kind words make hearts feel…',
                    bm: 'Kata-kata baik membuat hati berasa…'
                },
                options: [
                    {
                        en: 'Happy',
                        bm: 'Gembira'
                    },
                    {
                        en: 'Heavy',
                        bm: 'Berat'
                    },
                    {
                        en: 'Lost',
                        bm: 'Sesat'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'Think of a warm smile.',
                    bm: 'Fikirkan senyuman yang mesra.'
                },
                funFact: {
                    en: 'A smile is also a charity.',
                    bm: 'Senyuman juga satu sedekah.'
                }
            },
            {
                id: 'el-3',
                prompt: {
                    en: 'A good word is compared to a…',
                    bm: 'Kata yang baik diumpamakan seperti…'
                },
                options: [
                    {
                        en: 'Stone',
                        bm: 'Batu'
                    },
                    {
                        en: 'Good tree',
                        bm: 'Pokok yang baik'
                    },
                    {
                        en: 'Cloud',
                        bm: 'Awan'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'It has roots and branches.',
                    bm: 'Ia mempunyai akar dan dahan.'
                },
                funFact: {
                    en: 'Good deeds can keep growing, like a tree.',
                    bm: 'Amalan baik boleh terus berkembang seperti pokok.'
                }
            }
        ]
    },
    {
        id: 'seekers-cave',
        ageGroup: 'seekers',
        order: 1,
        title: {
            en: 'Guardians of the Cave',
            bm: 'Penghuni Gua'
        },
        subtitle: {
            en: 'Courage, faith and a long sleep',
            bm: 'Keberanian, iman dan tidur yang panjang'
        },
        surahRef: 'Surah Al-Kahf 18:9–26',
        illustration: 'cave',
        xpReward: 70,
        storyIntro: {
            en: 'A group of faithful youths sought safety in a cave. Allah sheltered them and made their story a sign for generations.',
            bm: 'Sekumpulan pemuda beriman berlindung di dalam gua. Allah memelihara mereka dan menjadikan kisah mereka tanda untuk generasi seterusnya.'
        },
        questions: [
            {
                id: 'sc-1',
                prompt: {
                    en: 'Why did the youths enter the cave?',
                    bm: 'Mengapakah para pemuda memasuki gua?'
                },
                options: [
                    {
                        en: 'To protect their faith',
                        bm: 'Untuk melindungi iman'
                    },
                    {
                        en: 'To find gold',
                        bm: 'Untuk mencari emas'
                    },
                    {
                        en: 'To race',
                        bm: 'Untuk berlumba'
                    },
                    {
                        en: 'To paint',
                        bm: 'Untuk melukis'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'They wanted to worship Allah safely.',
                    bm: 'Mereka mahu menyembah Allah dengan selamat.'
                },
                funFact: {
                    en: 'Al-Kahf means “The Cave”.',
                    bm: 'Al-Kahf bermaksud “Gua”.'
                }
            },
            {
                id: 'sc-2',
                prompt: {
                    en: 'What happened inside the cave?',
                    bm: 'Apakah yang berlaku di dalam gua?'
                },
                options: [
                    {
                        en: 'They built a palace',
                        bm: 'Mereka membina istana'
                    },
                    {
                        en: 'They slept for many years',
                        bm: 'Mereka tidur bertahun-tahun'
                    },
                    {
                        en: 'They sailed away',
                        bm: 'Mereka belayar pergi'
                    },
                    {
                        en: 'They planted a farm',
                        bm: 'Mereka menanam kebun'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Allah gave them a very long rest.',
                    bm: 'Allah memberi mereka rehat yang sangat panjang.'
                },
                funFact: {
                    en: 'Their story teaches that Allah has power over time.',
                    bm: 'Kisah mereka mengajar bahawa Allah berkuasa atas masa.'
                }
            },
            {
                id: 'sc-3',
                prompt: {
                    en: 'Which quality did the youths show?',
                    bm: 'Sifat apakah yang ditunjukkan para pemuda?'
                },
                options: [
                    {
                        en: 'Greed',
                        bm: 'Tamak'
                    },
                    {
                        en: 'Carelessness',
                        bm: 'Cuai'
                    },
                    {
                        en: 'Courage',
                        bm: 'Berani'
                    },
                    {
                        en: 'Pride',
                        bm: 'Sombong'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'They stood firm for what was right.',
                    bm: 'Mereka teguh mempertahankan kebenaran.'
                },
                funFact: {
                    en: 'Young people can be strong examples of faith.',
                    bm: 'Orang muda boleh menjadi contoh iman yang kuat.'
                }
            }
        ]
    },
    {
        id: 'seekers-hoopoe',
        ageGroup: 'seekers',
        order: 2,
        title: {
            en: 'The Hoopoe’s Message',
            bm: 'Pesanan Burung Hudhud'
        },
        subtitle: {
            en: 'A small scout with important news',
            bm: 'Peninjau kecil membawa berita penting'
        },
        surahRef: 'Surah An-Naml 27:20–28',
        illustration: 'hoopoe',
        xpReward: 70,
        storyIntro: {
            en: 'A hoopoe bird brought Prophet Sulayman important news from a distant land. The wise king checked the report before acting.',
            bm: 'Burung hudhud membawa berita penting dari negeri yang jauh kepada Nabi Sulaiman. Raja yang bijaksana itu menyemak berita sebelum bertindak.'
        },
        questions: [
            {
                id: 'sh-1',
                prompt: {
                    en: 'Which bird carried the news?',
                    bm: 'Burung apakah yang membawa berita?'
                },
                options: [
                    {
                        en: 'Hoopoe',
                        bm: 'Hudhud'
                    },
                    {
                        en: 'Penguin',
                        bm: 'Penguin'
                    },
                    {
                        en: 'Swan',
                        bm: 'Angsa'
                    },
                    {
                        en: 'Duck',
                        bm: 'Itik'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It has a crown-like crest.',
                    bm: 'Ia mempunyai jambul seperti mahkota.'
                },
                funFact: {
                    en: 'Hoopoes have striking black-and-white wings.',
                    bm: 'Burung hudhud mempunyai sayap berjalur hitam putih.'
                }
            },
            {
                id: 'sh-2',
                prompt: {
                    en: 'Who received the hoopoe’s message?',
                    bm: 'Siapakah yang menerima berita hudhud?'
                },
                options: [
                    {
                        en: 'Prophet Nuh',
                        bm: 'Nabi Nuh'
                    },
                    {
                        en: 'Prophet Sulayman',
                        bm: 'Nabi Sulaiman'
                    },
                    {
                        en: 'Prophet Yunus',
                        bm: 'Nabi Yunus'
                    },
                    {
                        en: 'Prophet Yusuf',
                        bm: 'Nabi Yusuf'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'He was a prophet and a king.',
                    bm: 'Baginda seorang nabi dan raja.'
                },
                funFact: {
                    en: 'Allah gave Sulayman understanding of birds.',
                    bm: 'Allah mengurniakan Nabi Sulaiman kefahaman bahasa burung.'
                }
            },
            {
                id: 'sh-3',
                prompt: {
                    en: 'What is wise when we hear big news?',
                    bm: 'Apakah tindakan bijak apabila menerima berita besar?'
                },
                options: [
                    {
                        en: 'Share it instantly',
                        bm: 'Sebarkan segera'
                    },
                    {
                        en: 'Ignore everyone',
                        bm: 'Abaikan semua orang'
                    },
                    {
                        en: 'Check if it is true',
                        bm: 'Semak kebenarannya'
                    },
                    {
                        en: 'Make it more exciting',
                        bm: 'Jadikannya lebih sensasi'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'Sulayman investigated first.',
                    bm: 'Nabi Sulaiman menyiasat dahulu.'
                },
                funFact: {
                    en: 'Checking facts is an important Quranic value.',
                    bm: 'Menyemak fakta ialah nilai penting dalam Al-Quran.'
                }
            }
        ]
    },
    {
        id: 'seekers-staff',
        ageGroup: 'seekers',
        order: 3,
        title: {
            en: 'The Path Through the Sea',
            bm: 'Jalan Merentasi Laut'
        },
        subtitle: {
            en: 'Hope when no path is visible',
            bm: 'Harapan ketika jalan tidak kelihatan'
        },
        surahRef: 'Surah Ash-Shuara 26:60–68',
        illustration: 'staff',
        xpReward: 70,
        storyIntro: {
            en: 'At the sea, Prophet Musa trusted Allah’s guidance. By Allah’s permission, a safe path opened through the water.',
            bm: 'Di tepi laut, Nabi Musa mempercayai petunjuk Allah. Dengan izin Allah, jalan yang selamat terbuka merentasi air.'
        },
        questions: [
            {
                id: 'ss-1',
                prompt: {
                    en: 'What stood in front of Musa’s people?',
                    bm: 'Apakah yang berada di hadapan kaum Nabi Musa?'
                },
                options: [
                    {
                        en: 'A sea',
                        bm: 'Laut'
                    },
                    {
                        en: 'A forest',
                        bm: 'Hutan'
                    },
                    {
                        en: 'A city',
                        bm: 'Bandar'
                    },
                    {
                        en: 'A garden',
                        bm: 'Taman'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It was deep water.',
                    bm: 'Ia air yang dalam.'
                },
                funFact: {
                    en: 'Allah can make a way when none seems possible.',
                    bm: 'Allah boleh membuka jalan ketika ia kelihatan mustahil.'
                }
            },
            {
                id: 'ss-2',
                prompt: {
                    en: 'Musa said, “My Lord is with me; He will…”',
                    bm: 'Nabi Musa berkata, “Tuhanku bersamaku; Dia akan…”'
                },
                options: [
                    {
                        en: 'Leave me',
                        bm: 'Meninggalkanku'
                    },
                    {
                        en: 'Guide me',
                        bm: 'Memberiku petunjuk'
                    },
                    {
                        en: 'Hide from me',
                        bm: 'Bersembunyi daripadaku'
                    },
                    {
                        en: 'Forget me',
                        bm: 'Melupakanku'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Allah shows the right way.',
                    bm: 'Allah menunjukkan jalan yang benar.'
                },
                funFact: {
                    en: 'Tawakkul means trusting Allah while doing our best.',
                    bm: 'Tawakal bermaksud mempercayai Allah sambil berusaha sebaiknya.'
                }
            },
            {
                id: 'ss-3',
                prompt: {
                    en: 'The sea opened by whose permission?',
                    bm: 'Laut terbelah dengan izin siapa?'
                },
                options: [
                    {
                        en: 'The people',
                        bm: 'Orang ramai'
                    },
                    {
                        en: 'The wind alone',
                        bm: 'Angin sahaja'
                    },
                    {
                        en: 'Allah',
                        bm: 'Allah'
                    },
                    {
                        en: 'The army',
                        bm: 'Tentera'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'The Creator controls all creation.',
                    bm: 'Pencipta menguasai seluruh ciptaan.'
                },
                funFact: {
                    en: 'Miracles happen only by Allah’s permission.',
                    bm: 'Mukjizat berlaku hanya dengan izin Allah.'
                }
            }
        ]
    },
    {
        id: 'seekers-camel',
        ageGroup: 'seekers',
        order: 4,
        title: {
            en: 'The Camel and Creation',
            bm: 'Unta dan Penciptaan'
        },
        subtitle: {
            en: 'Observe the world closely',
            bm: 'Perhatikan alam dengan teliti'
        },
        surahRef: 'Surah Al-Ghashiyah 88:17',
        illustration: 'camel',
        xpReward: 70,
        storyIntro: {
            en: 'The Quran invites us to look at the camel and wonder how it was created. Careful observation can grow gratitude.',
            bm: 'Al-Quran mengajak kita melihat unta dan merenung cara ia dicipta. Pemerhatian yang teliti dapat menumbuhkan rasa syukur.'
        },
        questions: [
            {
                id: 'sm-1',
                prompt: {
                    en: 'Which animal are we invited to observe?',
                    bm: 'Haiwan apakah yang kita diajak perhatikan?'
                },
                options: [
                    {
                        en: 'Camel',
                        bm: 'Unta'
                    },
                    {
                        en: 'Dolphin',
                        bm: 'Lumba-lumba'
                    },
                    {
                        en: 'Rabbit',
                        bm: 'Arnab'
                    },
                    {
                        en: 'Frog',
                        bm: 'Katak'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It is well suited to the desert.',
                    bm: 'Ia sangat sesuai hidup di padang pasir.'
                },
                funFact: {
                    en: 'Camels can close their nostrils during sandstorms.',
                    bm: 'Unta boleh menutup lubang hidung ketika ribut pasir.'
                }
            },
            {
                id: 'sm-2',
                prompt: {
                    en: 'Observing creation can grow our…',
                    bm: 'Memerhati ciptaan dapat menambah rasa…'
                },
                options: [
                    {
                        en: 'Boredom',
                        bm: 'Bosan'
                    },
                    {
                        en: 'Gratitude',
                        bm: 'Syukur'
                    },
                    {
                        en: 'Jealousy',
                        bm: 'Cemburu'
                    },
                    {
                        en: 'Anger',
                        bm: 'Marah'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'It means being thankful.',
                    bm: 'Ia bermaksud berterima kasih.'
                },
                funFact: {
                    en: 'The Quran often asks us to think and reflect.',
                    bm: 'Al-Quran sering mengajak kita berfikir dan merenung.'
                }
            },
            {
                id: 'sm-3',
                prompt: {
                    en: 'Which place suits a camel?',
                    bm: 'Tempat manakah sesuai untuk unta?'
                },
                options: [
                    {
                        en: 'Deep ocean',
                        bm: 'Laut dalam'
                    },
                    {
                        en: 'Icy lake',
                        bm: 'Tasik berais'
                    },
                    {
                        en: 'Desert',
                        bm: 'Padang pasir'
                    },
                    {
                        en: 'Tree branch',
                        bm: 'Dahan pokok'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'It is hot and sandy.',
                    bm: 'Ia panas dan berpasir.'
                },
                funFact: {
                    en: 'Wide camel feet help them walk on sand.',
                    bm: 'Tapak kaki unta yang lebar membantunya berjalan di atas pasir.'
                }
            }
        ]
    },
    {
        id: 'seekers-quran',
        ageGroup: 'seekers',
        order: 5,
        title: {
            en: 'The Book of Light',
            bm: 'Kitab Cahaya'
        },
        subtitle: {
            en: 'Guidance for growing hearts',
            bm: 'Petunjuk untuk hati yang berkembang'
        },
        surahRef: 'Surah Al-Baqarah 2:2',
        illustration: 'quran',
        xpReward: 70,
        storyIntro: {
            en: 'The Quran is guidance for people who are mindful of Allah. We approach it with clean hands, careful listening and respect.',
            bm: 'Al-Quran ialah petunjuk bagi orang yang bertakwa. Kita mendekatinya dengan tangan yang bersih, mendengar dengan teliti dan penuh hormat.'
        },
        questions: [
            {
                id: 'sq-1',
                prompt: {
                    en: 'The Quran is a book of…',
                    bm: 'Al-Quran ialah kitab…'
                },
                options: [
                    {
                        en: 'Guidance',
                        bm: 'Petunjuk'
                    },
                    {
                        en: 'Riddles only',
                        bm: 'Teka-teki sahaja'
                    },
                    {
                        en: 'Maps only',
                        bm: 'Peta sahaja'
                    },
                    {
                        en: 'Recipes',
                        bm: 'Resipi'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It shows us the right path.',
                    bm: 'Ia menunjukkan jalan yang benar.'
                },
                funFact: {
                    en: 'The Quran has 114 surahs.',
                    bm: 'Al-Quran mempunyai 114 surah.'
                }
            },
            {
                id: 'sq-2',
                prompt: {
                    en: 'How should we listen to Quran recitation?',
                    bm: 'Bagaimanakah kita patut mendengar bacaan Al-Quran?'
                },
                options: [
                    {
                        en: 'While shouting',
                        bm: 'Sambil menjerit'
                    },
                    {
                        en: 'Carefully and respectfully',
                        bm: 'Dengan teliti dan hormat'
                    },
                    {
                        en: 'Without caring',
                        bm: 'Tanpa peduli'
                    },
                    {
                        en: 'While interrupting',
                        bm: 'Sambil mencelah'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Give it your calm attention.',
                    bm: 'Berikan perhatian dengan tenang.'
                },
                funFact: {
                    en: 'Listening is one way to connect with the Quran.',
                    bm: 'Mendengar ialah salah satu cara mendekati Al-Quran.'
                }
            },
            {
                id: 'sq-3',
                prompt: {
                    en: 'What can we do after learning a good teaching?',
                    bm: 'Apakah yang boleh kita lakukan selepas mempelajari ajaran baik?'
                },
                options: [
                    {
                        en: 'Forget it',
                        bm: 'Melupakannya'
                    },
                    {
                        en: 'Hide it',
                        bm: 'Menyembunyikannya'
                    },
                    {
                        en: 'Practise it',
                        bm: 'Mengamalkannya'
                    },
                    {
                        en: 'Laugh at it',
                        bm: 'Mentertawakannya'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'Turn knowledge into action.',
                    bm: 'Jadikan ilmu sebagai amalan.'
                },
                funFact: {
                    en: 'Small good actions can become strong habits.',
                    bm: 'Amalan baik yang kecil boleh menjadi tabiat yang kukuh.'
                }
            }
        ]
    },
    {
        id: 'knights-ark',
        ageGroup: 'knights',
        order: 1,
        title: {
            en: 'Blueprint of Trust',
            bm: 'Pelan Sebuah Kepercayaan'
        },
        subtitle: {
            en: 'Nuh, perseverance and the ark',
            bm: 'Nuh, ketabahan dan bahtera'
        },
        surahRef: 'Surah Hud 11:25–49',
        illustration: 'ark',
        xpReward: 90,
        storyIntro: {
            en: 'Prophet Nuh called his people patiently and built the ark under divine guidance. His story teaches perseverance, responsibility and trust in Allah.',
            bm: 'Nabi Nuh menyeru kaumnya dengan sabar dan membina bahtera menurut petunjuk Ilahi. Kisahnya mengajar ketabahan, tanggungjawab dan tawakal kepada Allah.'
        },
        questions: [
            {
                id: 'ka-1',
                prompt: {
                    en: 'What quality best describes Nuh’s long mission?',
                    bm: 'Sifat apakah yang paling tepat menggambarkan dakwah panjang Nabi Nuh?'
                },
                options: [
                    {
                        en: 'Perseverance',
                        bm: 'Ketabahan'
                    },
                    {
                        en: 'Impatience',
                        bm: 'Tidak sabar'
                    },
                    {
                        en: 'Pride',
                        bm: 'Sombong'
                    },
                    {
                        en: 'Indifference',
                        bm: 'Tidak peduli'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'He continued despite rejection.',
                    bm: 'Baginda terus berusaha walaupun ditolak.'
                },
                funFact: {
                    en: 'Surah Nuh describes how he called his people night and day.',
                    bm: 'Surah Nuh menerangkan bagaimana baginda menyeru kaumnya siang dan malam.'
                }
            },
            {
                id: 'ka-2',
                prompt: {
                    en: 'Building the ark showed trust plus…',
                    bm: 'Pembinaan bahtera menunjukkan tawakal serta…'
                },
                options: [
                    {
                        en: 'No effort',
                        bm: 'Tanpa usaha'
                    },
                    {
                        en: 'Practical action',
                        bm: 'Tindakan praktikal'
                    },
                    {
                        en: 'Guesswork',
                        bm: 'Teka-teki'
                    },
                    {
                        en: 'Competition',
                        bm: 'Persaingan'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Faith was paired with careful work.',
                    bm: 'Iman disertai usaha yang teliti.'
                },
                funFact: {
                    en: 'Tawakkul includes taking responsible action.',
                    bm: 'Tawakal merangkumi usaha yang bertanggungjawab.'
                }
            },
            {
                id: 'ka-3',
                prompt: {
                    en: 'The ark sailed “in the name of…”',
                    bm: 'Bahtera belayar “dengan nama…”'
                },
                options: [
                    {
                        en: 'The wind',
                        bm: 'Angin'
                    },
                    {
                        en: 'The captain',
                        bm: 'Kapten'
                    },
                    {
                        en: 'Allah',
                        bm: 'Allah'
                    },
                    {
                        en: 'The stars',
                        bm: 'Bintang'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'See Surah Hud 11:41.',
                    bm: 'Rujuk Surah Hud 11:41.'
                },
                funFact: {
                    en: 'Bismillah reminds us to begin purposeful acts with Allah’s name.',
                    bm: 'Bismillah mengingatkan kita memulakan perbuatan baik dengan nama Allah.'
                }
            }
        ]
    },
    {
        id: 'knights-hoopoe',
        ageGroup: 'knights',
        order: 2,
        title: {
            en: 'The Ethics of Information',
            bm: 'Etika Maklumat'
        },
        subtitle: {
            en: 'Sulayman, the hoopoe and verification',
            bm: 'Sulaiman, hudhud dan semakan'
        },
        surahRef: 'Surah An-Naml 27:20–44',
        illustration: 'hoopoe',
        xpReward: 90,
        storyIntro: {
            en: 'The hoopoe presented significant news, but Prophet Sulayman did not accept it blindly. He chose verification, clear communication and wise diplomacy.',
            bm: 'Burung hudhud membawa berita penting, namun Nabi Sulaiman tidak menerimanya secara membuta tuli. Baginda memilih semakan, komunikasi jelas dan diplomasi bijaksana.'
        },
        questions: [
            {
                id: 'kh-1',
                prompt: {
                    en: 'What did Sulayman do with the hoopoe’s claim?',
                    bm: 'Apakah tindakan Nabi Sulaiman terhadap dakwaan hudhud?'
                },
                options: [
                    {
                        en: 'Verified it',
                        bm: 'Menyemaknya'
                    },
                    {
                        en: 'Published it instantly',
                        bm: 'Menerbitkannya segera'
                    },
                    {
                        en: 'Changed the story',
                        bm: 'Mengubah ceritanya'
                    },
                    {
                        en: 'Ignored all evidence',
                        bm: 'Mengabaikan semua bukti'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'He said they would see whether it was truthful.',
                    bm: 'Baginda berkata akan melihat sama ada berita itu benar.'
                },
                funFact: {
                    en: 'Verification is vital in today’s fast-moving media.',
                    bm: 'Semakan amat penting dalam media pantas hari ini.'
                }
            },
            {
                id: 'kh-2',
                prompt: {
                    en: 'Which modern habit matches this lesson?',
                    bm: 'Tabiat moden manakah selari dengan pengajaran ini?'
                },
                options: [
                    {
                        en: 'Forward every message',
                        bm: 'Majukan semua mesej'
                    },
                    {
                        en: 'Check reliable sources',
                        bm: 'Semak sumber yang boleh dipercayai'
                    },
                    {
                        en: 'Trust every headline',
                        bm: 'Percaya semua tajuk'
                    },
                    {
                        en: 'Remove context',
                        bm: 'Buang konteks'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Evidence matters before sharing.',
                    bm: 'Bukti penting sebelum berkongsi.'
                },
                funFact: {
                    en: 'Responsible sharing protects communities from harm.',
                    bm: 'Perkongsian bertanggungjawab melindungi masyarakat daripada mudarat.'
                }
            },
            {
                id: 'kh-3',
                prompt: {
                    en: 'Sulayman’s letter began by invoking…',
                    bm: 'Surat Nabi Sulaiman bermula dengan menyebut…'
                },
                options: [
                    {
                        en: 'His army',
                        bm: 'Tenteranya'
                    },
                    {
                        en: 'His wealth',
                        bm: 'Kekayaannya'
                    },
                    {
                        en: 'Allah, the Most Merciful',
                        bm: 'Allah Yang Maha Pemurah'
                    },
                    {
                        en: 'The hoopoe',
                        bm: 'Burung hudhud'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'It began with Bismillah.',
                    bm: 'Ia bermula dengan Bismillah.'
                },
                funFact: {
                    en: 'Surah An-Naml contains the full Bismillah within a verse.',
                    bm: 'Surah An-Naml mengandungi Bismillah lengkap di dalam satu ayat.'
                }
            }
        ]
    },
    {
        id: 'knights-cave',
        ageGroup: 'knights',
        order: 3,
        title: {
            en: 'Time in the Cave',
            bm: 'Masa di Dalam Gua'
        },
        subtitle: {
            en: 'Conviction, knowledge and humility',
            bm: 'Keyakinan, ilmu dan kerendahan hati'
        },
        surahRef: 'Surah Al-Kahf 18:9–26',
        illustration: 'cave',
        xpReward: 90,
        storyIntro: {
            en: 'The companions of the cave chose conviction over social pressure. The Quran also teaches humility about details known fully only to Allah.',
            bm: 'Ashabul Kahfi memilih keyakinan berbanding tekanan masyarakat. Al-Quran turut mengajar kerendahan hati tentang perkara yang hanya diketahui sepenuhnya oleh Allah.'
        },
        questions: [
            {
                id: 'kc-1',
                prompt: {
                    en: 'What social pressure did the youths resist?',
                    bm: 'Tekanan sosial apakah yang ditentang para pemuda?'
                },
                options: [
                    {
                        en: 'Abandoning their faith',
                        bm: 'Meninggalkan iman'
                    },
                    {
                        en: 'Learning a craft',
                        bm: 'Mempelajari kemahiran'
                    },
                    {
                        en: 'Helping neighbours',
                        bm: 'Membantu jiran'
                    },
                    {
                        en: 'Travelling safely',
                        bm: 'Mengembara dengan selamat'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'They stood for worshipping Allah alone.',
                    bm: 'Mereka teguh menyembah Allah sahaja.'
                },
                funFact: {
                    en: 'Moral courage can mean standing apart from a crowd.',
                    bm: 'Keberanian moral boleh bermaksud berbeza daripada orang ramai.'
                }
            },
            {
                id: 'kc-2',
                prompt: {
                    en: 'Why does the Quran discourage arguing over their number?',
                    bm: 'Mengapa Al-Quran tidak menggalakkan perdebatan tentang bilangan mereka?'
                },
                options: [
                    {
                        en: 'Numbers never matter',
                        bm: 'Angka tidak pernah penting'
                    },
                    {
                        en: 'The lesson matters more than speculation',
                        bm: 'Pengajaran lebih penting daripada tekaan'
                    },
                    {
                        en: 'History has no value',
                        bm: 'Sejarah tiada nilai'
                    },
                    {
                        en: 'Questions are forbidden',
                        bm: 'Soalan dilarang'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Focus on useful knowledge.',
                    bm: 'Fokus pada ilmu yang bermanfaat.'
                },
                funFact: {
                    en: 'Intellectual humility means knowing the limits of our knowledge.',
                    bm: 'Rendah hati dalam ilmu bermaksud mengetahui batas pengetahuan kita.'
                }
            },
            {
                id: 'kc-3',
                prompt: {
                    en: 'What phrase should accompany plans for tomorrow?',
                    bm: 'Apakah frasa yang patut disertakan pada rancangan masa depan?'
                },
                options: [
                    {
                        en: 'I know everything',
                        bm: 'Saya tahu semuanya'
                    },
                    {
                        en: 'It must happen',
                        bm: 'Ia mesti berlaku'
                    },
                    {
                        en: 'In sha Allah',
                        bm: 'Insya-Allah'
                    },
                    {
                        en: 'No one can change it',
                        bm: 'Tiada siapa boleh mengubahnya'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'It means “if Allah wills”.',
                    bm: 'Ia bermaksud “jika Allah menghendaki”.'
                },
                funFact: {
                    en: 'This reminder appears in Surah Al-Kahf 18:23–24.',
                    bm: 'Peringatan ini terdapat dalam Surah Al-Kahf 18:23–24.'
                }
            }
        ]
    },
    {
        id: 'knights-stars',
        ageGroup: 'knights',
        order: 4,
        title: {
            en: 'Signs on the Horizon',
            bm: 'Tanda di Ufuk'
        },
        subtitle: {
            en: 'Reason, reflection and creation',
            bm: 'Akal, renungan dan ciptaan'
        },
        surahRef: 'Surah Ali Imran 3:190–191',
        illustration: 'stars',
        xpReward: 90,
        storyIntro: {
            en: 'The alternation of night and day invites thoughtful reflection. Faith and reason work together when we study creation with humility.',
            bm: 'Pergantian malam dan siang mengajak kita merenung. Iman dan akal saling melengkapi ketika kita mengkaji ciptaan dengan rendah hati.'
        },
        questions: [
            {
                id: 'ks-1',
                prompt: {
                    en: 'What does the alternation of night and day invite?',
                    bm: 'Pergantian malam dan siang mengajak kita untuk…'
                },
                options: [
                    {
                        en: 'Reflect',
                        bm: 'Merenung'
                    },
                    {
                        en: 'Waste time',
                        bm: 'Membuang masa'
                    },
                    {
                        en: 'Avoid learning',
                        bm: 'Mengelak pembelajaran'
                    },
                    {
                        en: 'Boast',
                        bm: 'Bermegah'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'Use both heart and mind.',
                    bm: 'Gunakan hati dan akal.'
                },
                funFact: {
                    en: 'Many Quranic verses invite observation of nature.',
                    bm: 'Banyak ayat Al-Quran mengajak pemerhatian alam.'
                }
            },
            {
                id: 'ks-2',
                prompt: {
                    en: 'A balanced learner combines remembrance with…',
                    bm: 'Pelajar yang seimbang menggabungkan zikir dengan…'
                },
                options: [
                    {
                        en: 'Carelessness',
                        bm: 'Kecuaian'
                    },
                    {
                        en: 'Thoughtful reflection',
                        bm: 'Renungan mendalam'
                    },
                    {
                        en: 'Arrogance',
                        bm: 'Kesombongan'
                    },
                    {
                        en: 'Rumour',
                        bm: 'Khabar angin'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'The verses mention remembering and thinking.',
                    bm: 'Ayat tersebut menyebut zikir dan fikir.'
                },
                funFact: {
                    en: 'Tafakkur means deep, purposeful reflection.',
                    bm: 'Tafakur bermaksud renungan yang mendalam dan bertujuan.'
                }
            },
            {
                id: 'ks-3',
                prompt: {
                    en: 'Studying creation should lead to…',
                    bm: 'Mengkaji ciptaan sepatutnya membawa kepada…'
                },
                options: [
                    {
                        en: 'Self-importance',
                        bm: 'Rasa diri penting'
                    },
                    {
                        en: 'Confusion only',
                        bm: 'Kekeliruan sahaja'
                    },
                    {
                        en: 'Humility and gratitude',
                        bm: 'Rendah hati dan syukur'
                    },
                    {
                        en: 'Ignoring ethics',
                        bm: 'Mengabaikan etika'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'Knowledge should soften the heart.',
                    bm: 'Ilmu sepatutnya melembutkan hati.'
                },
                funFact: {
                    en: 'Wonder can be a doorway to gratitude.',
                    bm: 'Rasa kagum boleh menjadi pintu kepada syukur.'
                }
            }
        ]
    },
    {
        id: 'knights-quran',
        ageGroup: 'knights',
        order: 5,
        title: {
            en: 'Knowledge into Action',
            bm: 'Ilmu Menjadi Amalan'
        },
        subtitle: {
            en: 'Read, understand, live',
            bm: 'Baca, faham, amal'
        },
        surahRef: 'Surah Al-Asr 103:1–3',
        illustration: 'quran',
        xpReward: 90,
        storyIntro: {
            en: 'Surah Al-Asr presents a compact map for a meaningful life: faith, good action, truth and patient perseverance.',
            bm: 'Surah Al-Asr memberi peta ringkas untuk kehidupan bermakna: iman, amal soleh, kebenaran dan kesabaran.'
        },
        questions: [
            {
                id: 'kq-1',
                prompt: {
                    en: 'Which is the first foundation named in Surah Al-Asr?',
                    bm: 'Apakah asas pertama yang disebut dalam Surah Al-Asr?'
                },
                options: [
                    {
                        en: 'Faith',
                        bm: 'Iman'
                    },
                    {
                        en: 'Fame',
                        bm: 'Kemasyhuran'
                    },
                    {
                        en: 'Wealth',
                        bm: 'Kekayaan'
                    },
                    {
                        en: 'Speed',
                        bm: 'Kepantasan'
                    }
                ],
                correctIndex: 0,
                hint: {
                    en: 'It begins with believing.',
                    bm: 'Ia bermula dengan beriman.'
                },
                funFact: {
                    en: 'Al-Asr means “Time”.',
                    bm: 'Al-Asr bermaksud “Masa”.'
                }
            },
            {
                id: 'kq-2',
                prompt: {
                    en: 'Faith is paired with which practical quality?',
                    bm: 'Iman digandingkan dengan sifat praktikal yang mana?'
                },
                options: [
                    {
                        en: 'Endless discussion',
                        bm: 'Perbincangan tanpa henti'
                    },
                    {
                        en: 'Good actions',
                        bm: 'Amal soleh'
                    },
                    {
                        en: 'Private pride',
                        bm: 'Rasa bangga diri'
                    },
                    {
                        en: 'Avoiding responsibility',
                        bm: 'Mengelak tanggungjawab'
                    }
                ],
                correctIndex: 1,
                hint: {
                    en: 'Belief should shape what we do.',
                    bm: 'Kepercayaan harus membentuk tindakan.'
                },
                funFact: {
                    en: 'The Quran repeatedly connects iman with good deeds.',
                    bm: 'Al-Quran berulang kali menghubungkan iman dengan amal soleh.'
                }
            },
            {
                id: 'kq-3',
                prompt: {
                    en: 'What two things should people encourage in one another?',
                    bm: 'Apakah dua perkara yang harus saling dinasihati?'
                },
                options: [
                    {
                        en: 'Winning and fame',
                        bm: 'Kemenangan dan kemasyhuran'
                    },
                    {
                        en: 'Silence and comfort',
                        bm: 'Diam dan keselesaan'
                    },
                    {
                        en: 'Truth and patience',
                        bm: 'Kebenaran dan kesabaran'
                    },
                    {
                        en: 'Money and status',
                        bm: 'Wang dan kedudukan'
                    }
                ],
                correctIndex: 2,
                hint: {
                    en: 'One is honest; the other is steadfast.',
                    bm: 'Satu berkaitan jujur; satu lagi berkaitan keteguhan.'
                },
                funFact: {
                    en: 'Strong communities support truth with compassion and patience.',
                    bm: 'Masyarakat yang kuat menyokong kebenaran dengan belas kasihan dan sabar.'
                }
            }
        ]
    }
];
function getLevelsForAgeGroup(ageGroup) {
    return levels.filter((level)=>level.ageGroup === ageGroup).sort((a, b)=>a.order - b.order);
}
}),"[project]/output/nurquest/src/lib/speech.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "speakText",
    ()=>speakText,
    "stopSpeech",
    ()=>stopSpeech
]);
function speakText(text, language) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    const utterance = undefined;
}
function stopSpeech() {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
}),"[project]/output/nurquest/src/lib/storage.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "STORAGE_KEY",
    ()=>STORAGE_KEY,
    "defaultProgress",
    ()=>defaultProgress,
    "loadProgress",
    ()=>loadProgress,
    "resetProgress",
    ()=>resetProgress,
    "saveProgress",
    ()=>saveProgress
]);
const STORAGE_KEY = 'nurquest_save_v1';
const defaultProgress = {
    selectedAgeGroup: null,
    language: 'en',
    xp: 0,
    level: 1,
    streak: 0,
    istiqamahShields: 1,
    lastPlayedDate: null,
    completedLevels: {},
    unlockedBadges: [],
    totalCorrectAnswers: 0,
    totalQuestionsAnswered: 0,
    lastScoreByTopic: {}
};
function isProgress(value) {
    if (typeof value !== 'object' || value === null) return false;
    const record = value;
    return (record.selectedAgeGroup === null || record.selectedAgeGroup === 'explorers' || record.selectedAgeGroup === 'seekers' || record.selectedAgeGroup === 'knights') && (record.language === 'en' || record.language === 'bm') && typeof record.xp === 'number' && typeof record.completedLevels === 'object';
}
function loadProgress() {
    if ("TURBOPACK compile-time truthy", 1) return defaultProgress;
    //TURBOPACK unreachable
    ;
}
function saveProgress(progress) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function resetProgress() {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
})];})()

//# sourceMappingURL=output_nurquest_src_0d__18jghez-k._.js.map