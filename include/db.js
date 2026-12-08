import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { 
  DynamoDBDocumentClient 
} from "@aws-sdk/lib-dynamodb";

// 1. Initialize the base client (uses region/credentials from your environment)
const client = new DynamoDBClient({
    region: "local", 
    endpoint: "http://localhost:8000",
    credentials: {
      accessKeyId: "fakeMyKeyId",
      secretAccessKey: "fakeSecretAccessKey",
    },

});

// 2. Wrap with DocumentClient for native JS object support
const dbClient = DynamoDBDocumentClient.from(client);

export {dbClient};