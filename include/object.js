import {dbClient} from "./include/db.js";
import { PutCommand, DeleteCommand,UpdateCommand } from "@aws-sdk/lib-dynamodb";

class dbObject{
    table;
    uuid;

    dbObject(table,uuid){
        this.table = table;
        this.uuid = uuid;
    }

    insert(){
        let item = {};
        for(key in this.getDbKeys()){
            item[key] = this[key];
        }
        const command = new PutCommand({
            TableName: this.table,
            Item: item,
            // Optional: Prevent overwriting if an item with the same key already exists
            ConditionExpression: "attribute_not_exists(uuid)",
        });

        return docClient.send(command);
    }

    delete(){
        const command = new DeleteCommand({
            TableName: this.table,
            Key: {
                pk: "uuid"
            },
        });

        return dbClient.send(command);
    }

    update(){
        let updateExpression = "SET ";
        let updateExpressionArray = [];
        let expressionAttributeNames = {};
        let expressionAttributeValues = {};
        for(key in this.getDbKeys()){
            updateExpressionArray.push('#'+key+" = :"+key);
            expressionAttributeNames["#"+key] = key;
            expressionAttributeValues[":"+key] = this[key];
        }
        updateExpression += updateExpressionArray.join(",");
        return dbClient.send(new UpdateCommand({
            TableName: this.table,
            Key: { pk: "uuid" },
            UpdateExpression: updateExpression,
            ConditionExpression: "attribute_exists(pk)",
            ExpressionAttributeNames: expressionAttributeNames,
            ExpressionAttributeValues: expressionAttributeValues,
        }));
    }

    getDbKeys(){
        let returnArray = [];
        for(key in this){
            if (key != "table") {
                returnArray[key] = key;
            }            
        }
        return returnArray;
    }
}