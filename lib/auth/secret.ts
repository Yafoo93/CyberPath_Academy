import "server-only";

const configuredSecret = process.env.AUTH_SECRET;

export const authSecretReady =
  typeof configuredSecret === "string" &&
  configuredSecret.length >= 32 &&
  !configuredSecret.includes("replace-with");

export const authSecret =
  authSecretReady && configuredSecret ? configuredSecret : "";
