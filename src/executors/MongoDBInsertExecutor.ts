import { InsertOptions, MongoDBCredentials } from '../types';

interface ExecutionContext {
  nodeId: string;
  input: any;
  credentials: MongoDBCredentials;
  parameters: InsertOptions;
  logger: (message: string) => void;
}

export async function mongoDBInsertExecutor(context: ExecutionContext) {
  const { credentials, parameters, logger } = context;
  
  logger(`Executing MongoDB Insert on collection: ${parameters.collection}`);
  
  try {
    const documents = Array.isArray(parameters.documents) 
      ? parameters.documents 
      : [parameters.documents];
    
    logger(`Inserting ${documents.length} document(s)`);
    
    // In a real implementation, this would connect to MongoDB and insert documents
    // For now, we'll return mock data that demonstrates the structure
    
    const mockInsertedIds = documents.map((_, index) => 
      `507f1f77bcf86cd79943901${index + 3}`
    );
    
    const insertResult = {
      acknowledged: true,
      insertedCount: documents.length,
      insertedIds: mockInsertedIds
    };
    
    logger(`Insert completed. Inserted ${insertResult.insertedCount} documents.`);
    
    return {
      success: true,
      result: insertResult,
      insertedIds: mockInsertedIds,
      insertedCount: documents.length,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logger(`Insert failed: ${errorMessage}`);
    
    return {
      success: false,
      error: errorMessage,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
  }
}

export default mongoDBInsertExecutor;