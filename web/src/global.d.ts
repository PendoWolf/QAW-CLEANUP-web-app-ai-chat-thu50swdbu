/** Visitor or account metadata sent to Novus. `id` is required, every other field is a custom attribute. */
interface PendoMetadata {
  id: string;
  [field: string]: string | number | boolean | string[];
}

/** The Novus by Pendo web SDK, loaded by the install script in index.html. */
interface Pendo {
  initialize(options: { visitor: PendoMetadata; account?: PendoMetadata; buildId?: string }): void;
  identify(options: { visitor: PendoMetadata; account?: PendoMetadata }): void;
  /** Not part of the install script's queue, so it exists only once the SDK has loaded. */
  clearSession?: () => void;
}

declare var pendo: Pendo;
