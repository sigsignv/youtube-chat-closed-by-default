import { storage } from "#imports";

export const closedByDefaultStorage = storage.defineItem<boolean>(
  "local:closedByDefault",
  {
    fallback: true,
  },
);
