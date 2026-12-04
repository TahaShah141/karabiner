import { KarabinerRules } from "./types";

export const customRules: KarabinerRules[] = [
  // Define the Hyper key itself
  {
    description: "Hyper Key (⌃⌥⇧⌘)",
    manipulators: [
      {
        // description: "Function -> Hyper Key",
        description: "Function -> Hyper Key",
        from: {
          // key_code: "keyboard_fn",
          apple_vendor_top_case_key_code: "keyboard_fn",
          modifiers: {
            optional: ["any"],
          },
        },
        to: [
          {
            set_variable: {
              name: "hyper",
              value: 1,
            },
          },
        ],
        to_after_key_up: [
          {
            set_variable: {
              name: "hyper",
              value: 0,
            },
          },
        ],
        to_if_alone: [
          {
            key_code: "fn",
          },
        ],
        type: "basic",
      },
    ],
  },
  {
    description: "Map right option to control key globally",
    manipulators: [
      {
        type: "basic",
        from: {
          key_code: "right_option",
        },
        to: [
          {
            key_code: "left_control",
          },
        ],
      },
      {
        type: "basic",
        from: {
          key_code: "close_bracket",
        },
        to: [
          {
            key_code: "right_arrow",
          },
        ],
        conditions: [
          {
            type: "frontmost_application_if",
            bundle_identifiers: ["^com\\.microsoft\\.Powerpoint$", "^com\\.apple\\.Preview$"],
          },
        ],
      },
    ],
  },
  {
    description: "Right Command -> Hyper Key",
    manipulators: [
      {
        description: "Right Command -> Hyper Key",
        from: {
          key_code: "right_command",
          modifiers: {
            optional: ["any"],
          },
        },
        to: [
          {
            set_variable: {
              name: "hyper",
              value: 1,
            },
          },
        ],
        to_after_key_up: [
          {
            set_variable: {
              name: "hyper",
              value: 0,
            },
          },
        ],
        to_if_alone: [
          {
            key_code: "right_command", // Acts as normal Command key when pressed alone
          },
        ],
        type: "basic",
      },
    ],
  },
];
