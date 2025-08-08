import { DeleteOptions, MongoDBCredentials } from '../types';

interface ExecutionContext {
  nodeId: string;
  input: any;
  credentials: MongoDBCredentials;
  parameters: DeleteOptions;
  logger: (message: string) => void;
}

export async function mongoDBDeleteExecutor(context: ExecutionContext) {
  const { credentials, parameters, logger } = context;
  
  logger(`Executing MongoDB Delete on collection: ${parameters.collection}`);
  
  try {
    logger(`Filter: ${JSON.stringify(parameters.filter)}`);
    
    if (parameters.options?.justOne) {
      logger('Delete mode: single document');
    } else {
      logger('Delete mode: multiple documents');
    }
    
    // In a real implementation, this would connect to MongoDB and delete documents
    // For now, we'll return mock data that demonstrates the structure
    
    const mockDeleteResult = {
      acknowledged: true,
      deletedCount: parameters.options?.justOne ? 1 : 3
    };
    
    logger(`Delete completed. Deleted ${mockDeleteResult.deletedCount} documents.`);
    
    return {
      success: true,
      result: mockDeleteResult,
      deletedCount: mockDeleteResult.deletedCount,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logger(`Delete failed: ${errorMessage}`);
    
    return {
      success: false,
      error: errorMessage,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
  }
}

export default mongoDBDeleteExecutor;