import { QueryOptions, MongoDBCredentials } from '../types';

interface ExecutionContext {
  nodeId: string;
  input: any;
  credentials: MongoDBCredentials;
  parameters: QueryOptions;
  logger: (message: string) => void;
}

export async function mongoDBQueryExecutor(context: ExecutionContext) {
  const { credentials, parameters, logger } = context;
  
  logger(`Executing MongoDB Query on collection: ${parameters.collection}`);
  
  try {
    // In a real implementation, this would connect to MongoDB
    // For now, we'll return mock data that demonstrates the structure
    
    const mockResults = [
      {
        _id: "507f1f77bcf86cd799439011",
        name: "John Doe",
        email: "john@example.com",
        age: 30,
        department: "Engineering"
      },
      {
        _id: "507f1f77bcf86cd799439012", 
        name: "Jane Smith",
        email: "jane@example.com",
        age: 28,
        department: "Design"
      }
    ];
    
    // Apply mock filtering, projection, sorting based on parameters
    let results = mockResults;
    
    if (parameters.filter) {
      logger(`Applied filter: ${JSON.stringify(parameters.filter)}`);
    }
    
    if (parameters.projection) {
      logger(`Applied projection: ${JSON.stringify(parameters.projection)}`);
    }
    
    if (parameters.sort) {
      logger(`Applied sort: ${JSON.stringify(parameters.sort)}`);
    }
    
    if (parameters.limit) {
      results = results.slice(0, parameters.limit);
      logger(`Limited results to: ${parameters.limit}`);
    }
    
    if (parameters.skip) {
      results = results.slice(parameters.skip);
      logger(`Skipped: ${parameters.skip} documents`);
    }
    
    logger(`Query completed. Found ${results.length} documents.`);
    
    return {
      success: true,
      documents: results,
      count: results.length,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logger(`Query failed: ${errorMessage}`);
    
    return {
      success: false,
      error: errorMessage,
      executedAt: new Date().toISOString(),
      collection: parameters.collection,
      database: credentials.database
    };
  }
}

export default mongoDBQueryExecutor;