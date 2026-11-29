import { describeVariantParts } from "@/test/variant-parts";

import {
  DataOwnership,
  DataOwnershipList,
  DataOwnershipTable,
} from "./data-ownership";

describeVariantParts(
  "DataOwnership",
  DataOwnership,
  {
    list: DataOwnershipList,
    table: DataOwnershipTable,
  },
  {
    items: [
      {
        id: "1",
        dataType: "Chat history",
        description: "Messages you sent",
        retention: "30 days",
        deletable: true,
      },
      { id: "2", dataType: "Preferences", deletable: false },
    ],
    onDelete: () => undefined,
    onExport: () => undefined,
    onDeleteAll: () => undefined,
    title: "Your data",
  },
);
