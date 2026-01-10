import { ObjectId } from "mongoose";

export interface EventInterface{
   name:string,
   description?:string,
   start_time:Date,
   end_time:Date,
   category_id:ObjectId[]
}

export interface GetEventOptions {
   page:number,
   category_id:string|string[]|undefined
}