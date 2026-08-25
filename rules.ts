import { app, createHyperSubLayers, open, openApp, raycast, run, runMany, runRaycast } from "./utils";

import { KarabinerRules } from "./types";
import { customRules } from "./customRules";
// @ts-ignore
import fs from "fs";

const rules: KarabinerRules[] = [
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
      {
        // Right Command -> Hyper Key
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
  ...customRules,
  ...createHyperSubLayers({
    spacebar: open("raycast://extensions/koinzhang/browser-tabs/index"),
    slash: runMany(100,
      runRaycast("raycast://extensions/taha_shah/my-mac/toggle-autohide?launchType=background"),
      runRaycast("raycast://extensions/raycast/window-management/center?launchType=background"),
    ),
    // window movement
    backslash: raycast("raycast://extensions/raycast/window-management/almost-maximize"),
    right_arrow: raycast("raycast://extensions/raycast/window-management/right-half"),
    left_arrow: raycast("raycast://extensions/raycast/window-management/left-half"),
    down_arrow: raycast("raycast://extensions/raycast/window-management/bottom-half"),
    up_arrow: raycast("raycast://extensions/raycast/window-management/top-half"),
    c: raycast("raycast://extensions/raycast/window-management/center"),

    // b = "Bluetooth"
    b: {
      1: raycast("raycast-x://extensions/VladCuciureanu/toothpick/toggle-favorite-device-1?launchType=background"),
      2: raycast("raycast-x://extensions/VladCuciureanu/toothpick/toggle-favorite-device-2?launchType=background"),
      3: raycast("raycast-x://extensions/VladCuciureanu/toothpick/toggle-favorite-device-3?launchType=background"),
    },

    // d = "Display"
    d: {
      1: raycast("raycast://extensions/eluce2/displayplacer/preset4"),
      2: raycast("raycast://extensions/eluce2/displayplacer/preset1"),
      3: raycast("raycast://extensions/eluce2/displayplacer/preset3"),
      4: raycast("raycast://extensions/eluce2/displayplacer/preset2"),
    },

    // f = "Finder"
    f: {
      a: open("/Applications"),
      b: open("~/Desktop/Blender"),
      c: open("~/Desktop/Code"),
      d: open("~/Documents"),
      e: open("~/Downloads"),
      k: open("~/Desktop"),
      t: open("~/Triminage"),
      v: open("~/Dev"),
      y: open("~/FYP"),
      spacebar: raycast("raycast://extensions/taha_shah/new-finder/new-folder"),
      return_or_enter: raycast("raycast://extensions/taha_shah/new-finder/new-file"),
    },

    // l = LMS Links
    l: {
      c: open('https://lms.nust.edu.pk/portal/course/view.php?id=55607'),
      e: open('https://lms.nust.edu.pk/portal/course/view.php?id=55639'),
      i: open('https://lms.nust.edu.pk/portal/course/view.php?id=55642'),
      n: open('https://lms.nust.edu.pk/portal/course/view.php?id=55644'),
      p: open('https://lms.nust.edu.pk/portal/course/view.php?id=55637'),
    },

    // m = "Music"
    m: {
      c: raycast("raycast://extensions/mattisssa/spotify-player/copyUrl?launchType=background"),
      j: raycast("raycast://extensions/mattisssa/spotify-player/previous?launchType=background"),
      k: raycast("raycast://extensions/mattisssa/spotify-player/next?launchType=background"),
      l: raycast("raycast://extensions/mattisssa/spotify-player/like?launchType=background"),
      n: open("raycast://extensions/mattisssa/spotify-player/nowPlaying"),
      p: raycast("raycast://extensions/mattisssa/spotify-player/togglePlayPause?launchType=background"),
      q: open("raycast://extensions/mattisssa/spotify-player/queue"),
      s: open("raycast://extensions/mattisssa/spotify-player/search"),
    },

    // r = "Raycast"
    r: {
      b: raycast("raycast://extensions/VladCuciureanu/toothpick/connect-favorite-device-1?launchType=background"),
      c: raycast("raycast://extensions/raycast/raycast/reset-raycast-window-position"),
      p: raycast("raycast://extensions/thomas/color-picker/pick-color?launchType=background"),
      q: raycast("raycast://extensions/raycast/system/quit-all-applications"),
      t: raycast("raycast://extensions/raycast/typing-practice/start-typing-practice"),
      v: raycast("raycast://extensions/raycast/clipboard-history/clipboard-history")
    },

    // s = shottr
    s: {
      a: raycast("raycast://extensions/fernando_barrios/shottr/ssa?launchType=background"),
      f: raycast("raycast://extensions/fernando_barrios/shottr/ssfs?launchType=background"),
      o: raycast("raycast://extensions/fernando_barrios/shottr/sso?launchType=background"),
      w: raycast("raycast://extensions/fernando_barrios/shottr/ssrg?launchType=background"),
    },

    // v = "Volumes"
    v: {
      spacebar: raycast("raycast://extensions/taha_shah/ssd-management/list-volumes"),
      e: raycast("raycast://extensions/taha_shah/ssd-management/safe-eject?launchType=background"),
      m: raycast("raycast://extensions/taha_shah/ssd-management/mount-ssd?launchType=background"),
      s: raycast("raycast://extensions/taha_shah/ssd-management/run-simulator"),
    },

    // w = "Window"
    w: {
      f: raycast("raycast://extensions/raycast/window-management/toggle-fullscreen"),
      h: raycast("raycast://extensions/raycast/system/hide-all-apps-except-frontmost"),
      j: raycast("raycast://extensions/raycast/window-management/left-half"),
      k: raycast("raycast://extensions/raycast/window-management/right-half"),
      m: raycast("raycast://extensions/raycast/window-management/maximize"),
      r: raycast("raycast://extensions/raycast/window-management/reasonable-size"),
      s: raycast("raycast://extensions/raycast/system/unhide-all-hidden-apps"),
      x: raycast("raycast://extensions/raycast/window-management/maximize-width"),
      y: raycast("raycast://extensions/raycast/window-management/maximize-height"),
      slash: raycast("raycast://extensions/raycast/window-management/almost-maximize"),
      close_bracket: raycast("raycast://extensions/raycast/window-management/next-desktop"),
      open_bracket: raycast("raycast://extensions/raycast/window-management/previous-desktop"),
      equal_sign: raycast("raycast://extensions/raycast/window-management/make-larger"),
      hyphen: raycast("raycast://extensions/raycast/window-management/make-smaller"),
    },

  }),
];

fs.writeFileSync(
  "karabiner.json",
  JSON.stringify(
    {
      global: {
        show_in_menu_bar: false,
      },
      profiles: [
        {
          name: "Default",
          complex_modifications: {
            rules,
          },
        },
      ],
    },
    null,
    2
  )
);
