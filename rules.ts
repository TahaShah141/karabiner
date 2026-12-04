import { app, createHyperSubLayers, open, openApp, raycast, run, runMany, runRaycast } from "./utils";

import { KarabinerRules } from "./types";
import { customRules } from "./customRules";
// @ts-ignore
import fs from "fs";

const rules: KarabinerRules[] = [
  ...customRules,
  ...createHyperSubLayers({
    // window movement
    backslash: raycast("raycast://extensions/raycast/window-management/almost-maximize"),
    right_arrow: raycast("raycast://extensions/raycast/window-management/right-half"),
    left_arrow: raycast("raycast://extensions/raycast/window-management/left-half"),
    down_arrow: raycast("raycast://extensions/raycast/window-management/bottom-half"),
    up_arrow: raycast("raycast://extensions/raycast/window-management/top-half"),
    c: raycast("raycast://extensions/raycast/window-management/center"),

    // b = "Bluetooth"
    b: {
      1: raycast("raycast://extensions/VladCuciureanu/toothpick/toggle-favorite-device-1?launchType=background"),
      2: raycast("raycast://extensions/VladCuciureanu/toothpick/toggle-favorite-device-2?launchType=background"),
      3: raycast("raycast://extensions/VladCuciureanu/toothpick/toggle-favorite-device-3?launchType=background"),
    },

    // f = "Finder"
    f: {
      a: open("/Applications"),
      d: open("~/Documents"),
      e: open("~/Downloads"),
      v: open("~/Dev"),
      w: open("~/Alexein"),
      x: open("~/Desktop"),
      spacebar: raycast("raycast://extensions/taha_shah/new-finder/new-folder"),
      return_or_enter: raycast("raycast://extensions/taha_shah/new-finder/new-file"),
    },

    // m = "Music"
    m: {
      c: raycast("raycast://extensions/mattisssa/spotify-player/copyUrl?launchType=background"),
      j: raycast("raycast://extensions/mattisssa/spotify-player/previous?launchType=background"),
      k: raycast("raycast://extensions/mattisssa/spotify-player/next?launchType=background"),
      l: raycast("raycast://extensions/mattisssa/spotify-player/like?launchType=background"),
      p: raycast("raycast://extensions/mattisssa/spotify-player/togglePlayPause?launchType=background"),
      s: open("raycast://extensions/mattisssa/spotify-player/search"),
    },

    // r = "Raycast"
    r: {
      c: raycast("raycast://extensions/raycast/raycast/reset-raycast-window-position"),
      p: raycast("raycast://extensions/thomas/color-picker/pick-color?launchType=background"),
    },

    // s = shottr
    s: {
      a: raycast("raycast://extensions/fernando_barrios/shottr/ssa?launchType=background"),
      f: raycast("raycast://extensions/fernando_barrios/shottr/ssfs?launchType=background"),
      o: raycast("raycast://extensions/fernando_barrios/shottr/sso?launchType=background"),
      w: raycast("raycast://extensions/fernando_barrios/shottr/ssrg?launchType=background"),
    },

    // v = "Volumes"
    // v: {
    //   spacebar: raycast("raycast://extensions/taha_shah/ssd-management/list-volumes"),
    //   e: raycast("raycast://extensions/taha_shah/ssd-management/safe-eject?launchType=background"),
    //   m: raycast("raycast://extensions/taha_shah/ssd-management/mount-ssd?launchType=background"),
    //   s: raycast("raycast://extensions/taha_shah/ssd-management/run-simulator"),
    // },

    // w = "Window"
    w: {
      f: raycast("raycast://extensions/raycast/window-management/toggle-fullscreen"),
      h: raycast("raycast://extensions/raycast/system-actions/hide-all-apps-except-frontmost"),
      j: raycast("raycast://extensions/raycast/window-management/left-half"),
      k: raycast("raycast://extensions/raycast/window-management/right-half"),
      m: raycast("raycast://extensions/raycast/window-management/maximize"),
      r: raycast("raycast://extensions/raycast/window-management/reasonable-size"),
      s: raycast("raycast://extensions/raycast/system-actions/unhide-all-hidden-apps"),
      x: raycast("raycast://extensions/raycast/window-management/maximize-width"),
      y: raycast("raycast://extensions/raycast/window-management/maximize-height"),
      equal_sign: raycast("raycast://extensions/raycast/window-management/make-larger"),
      hyphen: raycast("raycast://extensions/raycast/window-management/make-smaller"),
      slash: raycast("raycast://extensions/raycast/window-management/almost-maximize"),
      close_bracket: raycast("raycast://extensions/raycast/window-management/next-desktop"),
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
          selected: true,
          complex_modifications: {
            rules,
          },
          virtual_hid_keyboard: { keyboard_type_v2: "ansi" },
        },
      ],
    },
    null,
    2
  )
);
