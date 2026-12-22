export interface ServerConfig {
  port: number;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  name: string;
}

export interface OpenAIConfig {
  apiKey: string;
}

export interface AppConfig {
  environment: string;
  server: ServerConfig;
  database: DatabaseConfig;
  openai: OpenAIConfig;
}
