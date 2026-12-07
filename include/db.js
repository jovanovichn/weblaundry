import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { 
  DynamoDBDocumentClient 
} from "@aws-sdk/lib-dynamodb";

// 1. Initialize the base client (uses region/credentials from your environment)
const client = new DynamoDBClient({
    region: "ap-southeast-2", 
    endpoint: "http://localhost:8000",
});

// 2. Wrap with DocumentClient for native JS object support
const dbClient = DynamoDBDocumentClient.from(client);

export {dbClient};