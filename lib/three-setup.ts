/**
 * THREE.Clock is deprecated in r183 but R3F v9.6.0 still instantiates it internally.
 * This uses THREE's official setConsoleFunction API to suppress only that warning
 * until R3F migrates to THREE.Timer.
 */
import * as THREE from "three";

THREE.setConsoleFunction((type, message, ...rest) => {
  if (
    type === "warn" &&
    typeof message === "string" &&
    message.includes("Clock") &&
    message.includes("deprecated")
  ) {
    return;
  }
  console[type]?.(message, ...rest);
});
