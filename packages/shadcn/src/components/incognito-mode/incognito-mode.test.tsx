import { describeVariantParts } from "@/test/variant-parts";

import {
  IncognitoMode,
  IncognitoModeBanner,
  IncognitoModeCard,
  IncognitoModeInline,
} from "./incognito-mode";

describeVariantParts(
  "IncognitoMode",
  IncognitoMode,
  {
    card: IncognitoModeCard,
    banner: IncognitoModeBanner,
    inline: IncognitoModeInline,
  },
  {
    enabled: true,
    onToggle: () => undefined,
    onEndSession: () => undefined,
    description: "Nothing is saved",
    retentionNotice: "Deleted when you close the chat",
  },
);
