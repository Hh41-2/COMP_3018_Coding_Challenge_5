import { Request, Response } from "express";
import { Resource } from "../models/resourceModel"
import { HTTP_STATUS } from "../../../constants/httpConstants"
import * as resourceService from "../services/resourceService";
import { successResponse } from "../models/responseModel";

export const healthCheck = (req: Request, res: Response) => {
       res.status(200).json({
              status: "OK",
              uptime: process.uptime(),
              timestamp: new Date().toISOString(),
              version: "1.0.0",
       });
}

export const getAllResource = (req: Request, res: Response) => {
       const resourecList: Resource[] = resourceService.getAllResource();
       res.status(HTTP_STATUS.OK).json(successResponse("Resource retrieved ", resourecList.length, resourecList) );
       
}

export const createResource = (req: Request, res: Response) => {
       const partialResource = req.body;
       
       if(partialResource.title === undefined){
              res.status(HTTP_STATUS.BAD_REQUEST).json({"message": "Missing required field: title"});
              return;
       }
       if(partialResource.type === undefined){
              res.status(HTTP_STATUS.BAD_REQUEST).json({"message": "Missing required field: type"});
              return;
       }
       if(partialResource.url === undefined){
              res.status(HTTP_STATUS.BAD_REQUEST).json({"message": "Missing required field: url"});
              return;
       }
       if(partialResource.description === undefined){
              res.status(HTTP_STATUS.BAD_REQUEST).json({"message": "Missing required field: description"});
              return;
       }

       const createResouce: Resource = resourceService.createResource(partialResource);

       res.status(HTTP_STATUS.CREATED).json(successResponse("Resource created", undefined, createResouce));
}