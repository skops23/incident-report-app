// Firebase resolves browser typings in TypeScript, while Metro selects the RN
// export on native. This function exists in @firebase/auth/dist/rn/index.js.
import type { Persistence, ReactNativeAsyncStorage } from "firebase/auth";
declare module "firebase/auth" {
  export function getReactNativePersistence(
    storage: ReactNativeAsyncStorage,
  ): Persistence;
}
