import { response } from "express";
import {dbClient} from "./db.js";
import { QueryCommand, PutCommand, DeleteCommand,UpdateCommand } from "@aws-sdk/lib-dynamodb";

class dbObject{
    table;
    uuid;

    constructor(table,uuid){
        this.table = table;
        this.uuid = uuid;
    }

    fetch(){
        const command = new QueryCommand({
            TableName: this.table,
            KeyConditionExpression: "id = :uuid",
            ExpressionAttributeValues: {
                ":uuid": this.uuid,
            },
        });

        return dbClient.send(command);
    }

    populate(reponse){
        for(key in response.Item){
            this[key] = response[key];
        }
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

        return dbClient.send(command);
    }

    static scan(table,search){
        let filterExpression = "";
        let filterExpressionArray = [];
        let expressionAttributeNames = {}
        let expressionAttributeValues = {};
        for(const [key,value] of search){
            try{
                let searchValue = search[key];
                if(searchValue){
                    expressionAttributeNames["#"+key] = key;
                    expressionAttributeValues[":"+key] = searchValue;
                    filterExpressionArray[key] = "#"+key+" = :"+key;
                }
            }catch(ex){}
        }
        filterExpression = filterExpressionArray.join(",");
        const command = new ScanCommand({
            TableName: table,
            // Optional: Filter results after reading
            FilterExpression: filterExpression,
            ExpressionAttributeNames: expressionAttributeNames,
            ExpressionAttributeValues: expressionAttributeValues
        });

        return dbClient.send(command);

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
            if (key != "table" && key != "sk") {
                returnArray[key] = key;
            }            
        }
        return returnArray;
    }
}

export {dbObject}