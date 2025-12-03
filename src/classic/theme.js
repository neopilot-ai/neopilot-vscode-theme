const { getVariant } = require("./process");
const { getColors } = require("./neopilot");

function getTheme({ style, name }) {
  // Usage: `auto('pink')`
  const auto = (hex) => getVariant(hex, style);

  // Usage: `pick({ light: "lightblue", dark: "darkblue" })`
  const pick = (options) => options[style];

  const neopilot = getColors(style);

  const workbenchForeground = pick({ light: neopilot.gray[8], dark: neopilot.gray[7] });
  const editorForeground = pick({ light: neopilot.gray[9], dark: neopilot.gray[7] });

  return {
    name: name,
    colors: {
      focusBorder: pick({ light: neopilot.blue[4], dark: neopilot.blue[3] }),
      foreground: pick({ light: neopilot.gray[7], dark: neopilot.gray[6] }),
      descriptionForeground: neopilot.gray[5],
      errorForeground: neopilot.red[6],

      "textLink.foreground": pick({ light: neopilot.blue[5], dark: neopilot.blue[6] }),
      "textLink.activeForeground": pick({ light: neopilot.blue[6], dark: neopilot.blue[7] }),
      "textBlockQuote.background": neopilot.gray[0],
      "textBlockQuote.border": neopilot.gray[2],
      "textCodeBlock.background": neopilot.gray[1],
      "textPreformat.foreground": neopilot.gray[6],
      "textSeparator.foreground": neopilot.gray[3],

      "button.background": pick({ light: "#159739", dark: neopilot.green[2] }),
      "button.foreground": pick({ light: neopilot.white, dark: neopilot.green[8] }),
      "button.hoverBackground": pick({ light: "#138934", dark: neopilot.green[3] }),

      "button.secondaryBackground": pick({ light: neopilot.gray[2], dark: neopilot.gray[2]}),
      "button.secondaryForeground": neopilot.black,
      "button.secondaryHoverBackground": pick({ light: neopilot.gray[3], dark: neopilot.gray[3]}),

      "checkbox.background": pick({ light: neopilot.gray[0], dark: neopilot.gray[2] }),
      "checkbox.border": pick({ light: neopilot.gray[3], dark: neopilot.white }),

      "dropdown.background": pick({ light: neopilot.gray[0], dark: neopilot.gray[1] }),
      "dropdown.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "dropdown.foreground": workbenchForeground,
      "dropdown.listBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),

      "input.background": pick({ light: neopilot.gray[0], dark: neopilot.gray[1] }),
      "input.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "input.foreground": workbenchForeground,
      "input.placeholderForeground": pick({ light: neopilot.gray[4], dark: neopilot.gray[5] }),

      "badge.foreground": pick({ light: neopilot.blue[6], dark: neopilot.blue[7] }),
      "badge.background": pick({ light: neopilot.blue[1], dark: neopilot.blue[2] }),

      "progressBar.background": neopilot.blue[4],

      "titleBar.activeForeground": workbenchForeground,
      "titleBar.activeBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "titleBar.inactiveForeground": neopilot.gray[5],
      "titleBar.inactiveBackground": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "titleBar.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),

      "activityBar.foreground": workbenchForeground,
      "activityBar.inactiveForeground": neopilot.gray[4],
      "activityBar.background": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "activityBarBadge.foreground": pick({ light: neopilot.white, dark: neopilot.black }),
      "activityBarBadge.background": pick({ light: neopilot.blue[4], dark: neopilot.blue[4] }),
      "activityBar.activeBorder": "#f9826c",
      "activityBar.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),

      "sideBar.foreground": neopilot.gray[6],
      "sideBar.background": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "sideBar.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "sideBarTitle.foreground": workbenchForeground,
      "sideBarSectionHeader.foreground": workbenchForeground,
      "sideBarSectionHeader.background": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "sideBarSectionHeader.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),

      "list.hoverForeground": workbenchForeground,
      "list.inactiveSelectionForeground": workbenchForeground,
      "list.activeSelectionForeground": workbenchForeground,
      "list.hoverBackground": pick({ light: "#ebf0f4", dark: "#282e34" }),
      "list.inactiveSelectionBackground": pick({ light: "#e8eaed", dark: "#282e34" }),
      "list.activeSelectionBackground": pick({ light: "#e2e5e9", dark: "#39414a" }),
      "list.inactiveFocusBackground": pick({ light: neopilot.blue[1], dark: "#1d2d3e" }),
      "list.focusBackground": pick({ light: "#cce5ff", dark: neopilot.blue[2] }),

      "tree.indentGuidesStroke": pick({ light: neopilot.gray[2], dark: neopilot.gray[1] }),

      "notificationCenterHeader.foreground": neopilot.gray[5],
      "notificationCenterHeader.background": pick({ light: neopilot.gray[2], dark: neopilot.gray[0] }),
      "notifications.foreground": workbenchForeground,
      "notifications.background": pick({ light: neopilot.gray[0], dark: neopilot.gray[1] }),
      "notifications.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "notificationsErrorIcon.foreground": neopilot.red[5],
      "notificationsWarningIcon.foreground": neopilot.orange[6],
      "notificationsInfoIcon.foreground": neopilot.blue[6],

      "pickerGroup.border": neopilot.gray[2],
      "pickerGroup.foreground": workbenchForeground,
      "quickInput.background": neopilot.gray[0],
      "quickInput.foreground": workbenchForeground,

      "statusBar.foreground": neopilot.gray[6],
      "statusBar.background": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "statusBar.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "statusBar.noFolderBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "statusBar.debuggingBackground": auto("#f9826c"),
      "statusBar.debuggingForeground": pick({ light: neopilot.white, dark: neopilot.black }),
      "statusBarItem.prominentBackground": pick({ light: "#e8eaed", dark: "#282e34" }),
      "statusBarItem.remoteForeground": neopilot.gray[6],
      "statusBarItem.remoteBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),

      "editorGroupHeader.tabsBackground": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "editorGroupHeader.tabsBorder": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "editorGroup.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),

      "tab.activeForeground": workbenchForeground,
      "tab.inactiveForeground": neopilot.gray[5],
      "tab.inactiveBackground": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "tab.activeBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "tab.hoverBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "tab.unfocusedHoverBackground": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "tab.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "tab.unfocusedActiveBorderTop": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "tab.activeBorder": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "tab.unfocusedActiveBorder": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "tab.activeBorderTop": "#f9826c",

      "breadcrumb.foreground": neopilot.gray[5],
      "breadcrumb.focusForeground": workbenchForeground,
      "breadcrumb.activeSelectionForeground": neopilot.gray[6],
      "breadcrumbPicker.background": pick({ light: neopilot.gray[0], dark: "#2b3036" }),

      "editor.foreground": editorForeground,
      "editor.background": pick({ light: neopilot.white, dark: neopilot.gray[0] }),
      "editorWidget.background": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "editor.foldBackground": pick({ light: "#d1d5da11", dark: "#58606915" }), // needs opacity
      "editor.lineHighlightBackground": pick({ light: neopilot.gray[1], dark: "#2b3036" }),
      "editorLineNumber.foreground": pick({ light: "#1b1f234d", dark: neopilot.gray[2] }),
      "editorLineNumber.activeForeground": editorForeground,
      "editorIndentGuide.background": pick({ light: "#eff2f6", dark: neopilot.gray[1] }),
      "editorIndentGuide.activeBackground": pick({ light: "#d7dbe0", dark: neopilot.gray[2] }),
      "editorWhitespace.foreground": pick({ light: neopilot.gray[3], dark: neopilot.gray[2] }),
      "editorCursor.foreground": neopilot.blue[7],
      "editorError.foreground": neopilot.red[6],
      "editorWarning.foreground": neopilot.yellow[6],

      "editor.findMatchBackground": pick({ light: neopilot.yellow[4], dark: "#ffd33d44" }),
      "editor.findMatchHighlightBackground": pick({ light: "#ffdf5d66", dark: "#ffd33d22" }),
      "editor.linkedEditingBackground": pick({ light: "#0366d611", dark: "#3392FF22" }),
      "editor.inactiveSelectionBackground": pick({ light: "#0366d611", dark: "#3392FF22" }),
      "editor.selectionBackground": pick({ light: "#0366d625", dark: "#3392FF44" }),
      "editor.selectionHighlightBackground": pick({ light: "#34d05840", dark: "#17E5E633" }),
      "editor.selectionHighlightBorder": pick({ light: "#34d05800", dark: "#17E5E600" }),
      "editor.wordHighlightBackground": pick({ light: "#34d05800", dark: "#17E5E600" }),
      "editor.wordHighlightStrongBackground": pick({ light: "#34d05800", dark: "#17E5E600" }),
      "editor.wordHighlightBorder": pick({ light: "#24943e99", dark: "#17E5E699" }),
      "editor.wordHighlightStrongBorder": pick({ light: "#24943e50", dark: "#17E5E666" }),
      "editorBracketMatch.background": pick({ light: "#34d05840", dark: "#17E5E650" }),
      "editorBracketMatch.border": pick({ light: "#34d05800", dark: "#17E5E600" }),

      "editorGutter.modifiedBackground": pick({ light: neopilot.blue[4], dark: neopilot.blue[5] }),
      "editorGutter.addedBackground": pick({ light: neopilot.green[5], dark: neopilot.green[4] }),
      "editorGutter.deletedBackground": neopilot.red[5],

      "diffEditor.insertedTextBackground": pick({ light: "#34d05822", dark: "#28a74530" }),
      "diffEditor.removedTextBackground": pick({ light: "#d73a4922", dark: "#d73a4930" }),

      "scrollbar.shadow": pick({ light: "#6a737d33", dark: "#0008" }),
      "scrollbarSlider.background": pick({ light: "#959da533", dark: "#6a737d33" }),
      "scrollbarSlider.hoverBackground": pick({ light: "#959da544", dark: "#6a737d44" }),
      "scrollbarSlider.activeBackground": pick({ light: "#959da588", dark: "#6a737d88" }),
      "editorOverviewRuler.border": neopilot.white,

      "panel.background": pick({ light: neopilot.gray[1], dark: "#1f2428" }),
      "panel.border": pick({ light: neopilot.gray[2], dark: neopilot.white }),
      "panelTitle.activeBorder": "#f9826c",
      "panelTitle.activeForeground": workbenchForeground,
      "panelTitle.inactiveForeground": neopilot.gray[5],
      "panelInput.border": pick({ light: neopilot.gray[2], dark: neopilot.gray[1] }),

      "terminal.foreground": neopilot.gray[6],
      "terminal.tab.activeBorder": "#f9826c",
      "terminalCursor.background": neopilot.gray[3],
      "terminalCursor.foreground": neopilot.blue[6],

      // Test ANSI colors with:
      // echo -e "\033[0mNC (No color)"
      // echo -e "\033[1;37mWHITE\t\033[0;30mBLACK"
      // echo -e "\033[0;34mBLUE\t\033[1;34mLIGHT_BLUE"
      // echo -e "\033[0;32mGREEN\t\033[1;32mLIGHT_GREEN"
      // echo -e "\033[0;36mCYAN\t\033[1;36mLIGHT_CYAN"
      // echo -e "\033[0;31mRED\t\033[1;31mLIGHT_RED"
      // echo -e "\033[0;35mPURPLE\t\033[1;35mLIGHT_PURPLE"
      // echo -e "\033[0;33mYELLOW\t\033[1;33mLIGHT_YELLOW"
      // echo -e "\033[1;30mGRAY\t\033[0;37mLIGHT_GRAY"
      "terminal.ansiBrightWhite": pick({ light: neopilot.gray[3], dark: neopilot.gray[9] }), // WHITE
      "terminal.ansiWhite": pick({ light: neopilot.gray[5], dark: neopilot.gray[6] }),  // LIGHT_GRAY
      "terminal.ansiBrightBlack": pick({ light: neopilot.gray[4], dark: neopilot.gray[5] }), // GRAY
      "terminal.ansiBlack": pick({ light: neopilot.gray[9], dark: neopilot.gray[3] }), // BLACK
      "terminal.ansiBlue": neopilot.blue[5],
      "terminal.ansiBrightBlue": neopilot.blue[6],
      "terminal.ansiGreen": neopilot.green[5],
      "terminal.ansiBrightGreen": neopilot.green[6],
      "terminal.ansiCyan": pick({ light: "#1b7c83", dark: "#39c5cf" }),
      "terminal.ansiBrightCyan": pick({ light: "#3192aa", dark: "#56d4dd" }),
      "terminal.ansiRed": neopilot.red[5],
      "terminal.ansiBrightRed": neopilot.red[6],
      "terminal.ansiMagenta": neopilot.purple[6],
      "terminal.ansiBrightMagenta": neopilot.purple[6],
      "terminal.ansiYellow": pick({ light: neopilot.yellow[7], dark: neopilot.yellow[6] }),
      "terminal.ansiBrightYellow": pick({ light: neopilot.yellow[8], dark: neopilot.yellow[6] }),

      "editorBracketHighlight.foreground1": neopilot.blue[6],
      "editorBracketHighlight.foreground2": neopilot.orange[6],
      "editorBracketHighlight.foreground3": neopilot.purple[6],
      "editorBracketHighlight.foreground4": neopilot.blue[6],
      "editorBracketHighlight.foreground5": neopilot.orange[6],
      "editorBracketHighlight.foreground6": neopilot.purple[6],

      "gitDecoration.addedResourceForeground": neopilot.green[5],
      "gitDecoration.modifiedResourceForeground": neopilot.blue[6],
      "gitDecoration.deletedResourceForeground": neopilot.red[5],
      "gitDecoration.untrackedResourceForeground": neopilot.green[5],
      "gitDecoration.ignoredResourceForeground": neopilot.gray[4],
      "gitDecoration.conflictingResourceForeground": neopilot.orange[6],
      "gitDecoration.submoduleResourceForeground": neopilot.gray[4],

      "debugToolBar.background": pick({ light: neopilot.white, dark: "#2b3036" }),
      "editor.stackFrameHighlightBackground": pick({ light: "#ffd33d33", dark: "#C6902625" }), // needs opacity (yellow)
      "editor.focusedStackFrameHighlightBackground": pick({ light: "#28a74525", dark: "#2b6a3033" }), // needs opacity (green)

      "peekViewEditor.matchHighlightBackground": pick({ dark: "#ffd33d33" }),
      "peekViewResult.matchHighlightBackground": pick({ dark: "#ffd33d33" }),
      "peekViewEditor.background": pick({ dark: "#1f242888" }),
      "peekViewResult.background": pick({ dark: "#1f2428" }),

      "settings.headerForeground": workbenchForeground,
      "settings.modifiedItemIndicator": neopilot.blue[4],
      "welcomePage.buttonBackground": neopilot.gray[1],
      "welcomePage.buttonHoverBackground": neopilot.gray[2],
    },
    semanticHighlighting: true,
    tokenColors: [
      {
        scope: ["comment", "punctuation.definition.comment", "string.comment"],
        settings: {
          foreground: pick({ light: neopilot.gray[5], dark: neopilot.gray[4] }),
        },
      },
      {
        scope: [
          "constant",
          "entity.name.constant",
          "variable.other.constant",
          "variable.other.enummember",
          "variable.language",
        ],
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: ["entity", "entity.name"],
        settings: {
          foreground: pick({ light: neopilot.purple[5], dark: neopilot.purple[6] }),
        },
      },
      {
        scope: "variable.parameter.function",
        settings: {
          foreground: editorForeground,
        },
      },
      {
        scope: "entity.name.tag",
        settings: {
          foreground: neopilot.green[6],
        },
      },
      {
        scope: "keyword",
        settings: {
          foreground: pick({ light: neopilot.red[5], dark: neopilot.red[6] }),
        },
      },
      {
        scope: ["storage", "storage.type"],
        settings: {
          foreground: pick({ light: neopilot.red[5], dark: neopilot.red[6] }),
        },
      },
      {
        scope: [
          "storage.modifier.package",
          "storage.modifier.import",
          "storage.type.java",
        ],
        settings: {
          foreground: editorForeground,
        },
      },
      {
        scope: [
          "string",
          "punctuation.definition.string",
          "string punctuation.section.embedded source",
        ],
        settings: {
          foreground: pick({ light: neopilot.blue[8], dark: "#9ecbff" }),
        },
      },
      {
        scope: "support",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "meta.property-name",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "variable",
        settings: {
          foreground: neopilot.orange[6],
        },
      },
      {
        scope: "variable.other",
        settings: {
          foreground: editorForeground,
        },
      },
      {
        scope: "invalid.broken",
        settings: {
          fontStyle: "italic",
          foreground: neopilot.red[7],
        },
      },
      {
        scope: "invalid.deprecated",
        settings: {
          fontStyle: "italic",
          foreground: neopilot.red[7],
        },
      },
      {
        scope: "invalid.illegal",
        settings: {
          fontStyle: "italic",
          foreground: neopilot.red[7],
        },
      },
      {
        scope: "invalid.unimplemented",
        settings: {
          fontStyle: "italic",
          foreground: neopilot.red[7],
        },
      },
      {
        scope: "carriage-return",
        settings: {
          fontStyle: "italic underline",
          background: pick({ light: neopilot.red[5], dark: neopilot.red[6] }),
          foreground: neopilot.gray[0],
          content: "^M",
        },
      },
      {
        scope: "message.error",
        settings: {
          foreground: neopilot.red[7],
        },
      },
      {
        scope: "string variable",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: ["source.regexp", "string.regexp"],
        settings: {
          foreground: neopilot.blue[8],
        },
      },
      {
        scope: [
          "string.regexp.character-class",
          "string.regexp constant.character.escape",
          "string.regexp source.ruby.embedded",
          "string.regexp string.regexp.arbitrary-repitition",
        ],
        settings: {
          foreground: neopilot.blue[8],
        },
      },
      {
        scope: "string.regexp constant.character.escape",
        settings: {
          fontStyle: "bold",
          foreground: neopilot.green[6],
        },
      },
      {
        scope: "support.constant",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "support.variable",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "meta.module-reference",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "punctuation.definition.list.begin.markdown",
        settings: {
          foreground: neopilot.orange[6],
        },
      },
      {
        scope: ["markup.heading", "markup.heading entity.name"],
        settings: {
          fontStyle: "bold",
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "markup.quote",
        settings: {
          foreground: neopilot.green[6],
        },
      },
      {
        scope: "markup.italic",
        settings: {
          fontStyle: "italic",
          foreground: editorForeground,
        },
      },
      {
        scope: "markup.bold",
        settings: {
          fontStyle: "bold",
          foreground: editorForeground,
        },
      },
      {
        scope: ["markup.underline"],
        settings: {
          fontStyle: "underline",
        },
      },
      {
        scope: ["markup.strikethrough"],
        settings: {
          fontStyle: "strikethrough",
        },
      },
      {
        scope: "markup.inline.raw",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: [
          "markup.deleted",
          "meta.diff.header.from-file",
          "punctuation.definition.deleted",
        ],
        settings: {
          background: neopilot.red[0],
          foreground: neopilot.red[7],
        },
      },
      {
        scope: [
          "markup.inserted",
          "meta.diff.header.to-file",
          "punctuation.definition.inserted",
        ],
        settings: {
          background: neopilot.green[0],
          foreground: neopilot.green[6],
        },
      },
      {
        scope: ["markup.changed", "punctuation.definition.changed"],
        settings: {
          background: neopilot.orange[1],
          foreground: neopilot.orange[6],
        },
      },
      {
        scope: ["markup.ignored", "markup.untracked"],
        settings: {
          foreground: neopilot.gray[1],
          background: neopilot.blue[6],
        },
      },
      {
        scope: "meta.diff.range",
        settings: {
          foreground: pick({ light: neopilot.purple[5], dark: neopilot.purple[6] }),
          fontStyle: "bold",
        },
      },
      {
        scope: "meta.diff.header",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "meta.separator",
        settings: {
          fontStyle: "bold",
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: "meta.output",
        settings: {
          foreground: neopilot.blue[6],
        },
      },
      {
        scope: [
          "brackethighlighter.tag",
          "brackethighlighter.curly",
          "brackethighlighter.round",
          "brackethighlighter.square",
          "brackethighlighter.angle",
          "brackethighlighter.quote",
        ],
        settings: {
          foreground: neopilot.gray[6],
        },
      },
      {
        scope: "brackethighlighter.unmatched",
        settings: {
          foreground: neopilot.red[7],
        },
      },
      {
        scope: ["constant.other.reference.link", "string.other.link"],
        settings: {
          foreground: neopilot.blue[8],
          fontStyle: "underline",
        },
      },
    ],
  };
}

module.exports = getTheme;