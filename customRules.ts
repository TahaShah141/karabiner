import { KarabinerRules } from "./types";

export const customRules: KarabinerRules[] = [
  {
    description: "Map [ to left arrow and ] to right arrow only in PowerPoint and Preview",
    manipulators: [
      {
        type: "basic",
        from: {
          key_code: "open_bracket",
        },
        to: [
          {
            key_code: "left_arrow",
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
  // {
  //   description: "Map WASD to arrow keys in PowerPoint and Preview",
  //   manipulators: [
  //     {
  //       type: "basic",
  //       from: { key_code: "w" },
  //       to: [{ key_code: "up_arrow" }],
  //       conditions: [
  //         {
  //           type: "frontmost_application_if",
  //           bundle_identifiers: [
  //             "^com\\.microsoft\\.Powerpoint$",
  //             "^com\\.apple\\.Preview$"
  //           ],
  //         },
  //       ],
  //     },
  //     {
  //       type: "basic",
  //       from: { key_code: "a" },
  //       to: [{ key_code: "left_arrow" }],
  //       conditions: [
  //         {
  //           type: "frontmost_application_if",
  //           bundle_identifiers: [
  //             "^com\\.microsoft\\.Powerpoint$",
  //             "^com\\.apple\\.Preview$"
  //           ],
  //         },
  //       ],
  //     },
  //     {
  //       type: "basic",
  //       from: { key_code: "s" },
  //       to: [{ key_code: "down_arrow" }],
  //       conditions: [
  //         {
  //           type: "frontmost_application_if",
  //           bundle_identifiers: [
  //             "^com\\.microsoft\\.Powerpoint$",
  //             "^com\\.apple\\.Preview$"
  //           ],
  //         },
  //       ],
  //     },
  //     {
  //       type: "basic",
  //       from: { key_code: "d" },
  //       to: [{ key_code: "right_arrow" }],
  //       conditions: [
  //         {
  //           type: "frontmost_application_if",
  //           bundle_identifiers: [
  //             "^com\\.microsoft\\.Powerpoint$",
  //             "^com\\.apple\\.Preview$"
  //           ],
  //         },
  //       ],
  //     },
  //   ],
  // },
];
