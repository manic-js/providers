export interface ManicPlugin {
  name: string;
  mcpPath?: string;
}

export interface ManicConfig {
  app?: {
    name?: string;
  };
  plugins?: ManicPlugin[];
  swagger?:
    | false
    | {
        path?: string;
      };
}
