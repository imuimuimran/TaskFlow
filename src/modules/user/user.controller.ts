import type { Request, Response } from "express";
import * as userService from "@/modules/user/user.service";
import { sendResponse } from "@/utils/sendResponse";

export const createUser = async (req: Request, res: Response) => {
  const result = await userService.createUser(req.body);

  if (!result.ok) {
    // res.status(409).json({ success: false, message: result.error });
    sendResponse(res, {
      statusCode: 409,
      success: false,
      message: result.error,
    });
    return;
  }

  // res.status(201).json({
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User created successfully",
    data: result.data,
  });
};

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  // res.status(200).json({
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users Retrieved Successfully",
    data: users,
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await userService.getUserById(id);

  if (!user) {
    // res.status(404).json({
    //   success: false,
    //   message: "User not found",
    // });
    sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "User not found",
    });
    return;
  }

  // res.status(200).json({
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User Retrieved Successfully",
    data: user,
  });
};

export const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await userService.updateUser(id, req.body);

  if (!result.ok) {
    const statusCode = result.reason === "NOT_FOUND" ? 404 : 409;
    // res.status(satatusCode).json({ success: false, message: result.error });
    sendResponse(res, {
      statusCode,
      success: false,
      message: result.error,
    });

    return;
  }

  // res.status(200).json({
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User updated successfully",
    data: result.data,
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await userService.deleteUser(id);

  if (!user) {
    // res.status(404).json({ success: false, message: "USer not found" });
    sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "User not found",
    });

    return;
  }

  // res.status(200).json({
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User Deleted successfully",
    data: user,
  });
};
