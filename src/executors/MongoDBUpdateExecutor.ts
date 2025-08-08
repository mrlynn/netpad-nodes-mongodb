import { UpdateOptions, MongoDBCredentials } from '../types';

interface ExecutionContext {
  nodeId: string;
  input: any;
  credentials: MongoDBCredentials;
  parameters: UpdateOptions;
  logger: (message: string) => void;
}

export async function mongoDBUpdateExecutor(context: ExecutionContext) {
  const { credentials, parameters, logger } = context;
  
  logger(`Executing MongoDB Update on collection: ${parameters.collection}`);
  
  try {
    logger(`Filter: ${JSON.stringify(parameters.filter)}`);
    logger(`Update: ${JSON.stringify(parameters.update)}`);
    
    if (parameters.options?.upsert) {
      logger('Upsert mode enabled');
    }
    
    // In a real implementation, this would connect to MongoDB and update documents
    // For now, we'll return mock data that demonstrates the structure
    
    const mockUpdateResult = {
      acknowledged: true,
      matchedCount: 2,
      modifiedCount: 2,
      upsertedCount: parameters.options?.upsert ? 1 : 0,
      upsertedId: parameters.options?.upsert ? "507f1f77bcf86cd799439015" : null
    };
    
    logger(`Update completed. Modified ${mockUpdateResult.modifiedCount} documents.`);
    
    return {
      success: true,
      result: mockUpdateResult,
      matchedCount: mockUpdateResult.matchedCount,
      modifiedCount: mockUpdateResult.modifiedCount,
      upsertedCount: mockUpdateResult.upsertedCount,
      upsertedId: mockUpdateResult.upsertedId,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logger(`Update failed: ${errorMessage}`);
    
    return {
      success: false,
      error: errorMessage,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
  }
}

export default mongoDBUpdateExecutor;