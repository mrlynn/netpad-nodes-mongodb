export interface MongoDBCredentials {
  connectionString: string;
  database: string;
  username?: string;
  password?: string;
  authSource?: string;
  ssl?: boolean;
}

export interface QueryOptions {
  collection: string;
  filter?: object;
  projection?: object;
  sort?: object;
  limit?: number;
  skip?: number;
}

export interface InsertOptions {
  collection: string;
  documents: object | object[];
  options?: {
    ordered?: boolean;
    bypassDocumentValidation?: boolean;
  };
}

export interface UpdateOptions {
  collection: string;
  filter: object;
  update: object;
  options?: {
    upsert?: boolean;
    multi?: boolean;
    arrayFilters?: object[];
  };
}

export interface DeleteOptions {
  collection: string;
  filter: object;
  options?: {
    justOne?: boolean;
  };
}

export interface AggregateOptions {
  collection: string;
  pipeline: object[];
  options?: {
    allowDiskUse?: boolean;
    cursor?: object;
    maxTimeMS?: number;
  };
}