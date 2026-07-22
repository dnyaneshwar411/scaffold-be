import { Request, Response } from "express";
import catchAsync from "../../common/utils/catchAsync.js";
import httpStatus from "http-status";

export default class AuthController {
  static login = catchAsync(
    async function (req: Request, res: Response) {
      res.status(httpStatus.OK).json({ code: httpStatus.OK, message: "Logged In Successfully!" })
    }
  )

  static logout = catchAsync(
    async function (req: Request, res: Response) {
      res.status(httpStatus.OK).json({ code: httpStatus.OK, message: "Logged In Successfully!" })
    }
  )

  static refreshToken = catchAsync(
    async function (req: Request, res: Response) {
      res.status(httpStatus.OK).json({ code: httpStatus.OK, message: "Logged In Successfully!" })
    }
  )
}