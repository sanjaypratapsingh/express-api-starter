import { Request, Response } from "express";
import {
  getUsers as getUsersService,
  getUserById as getUserByIdService,
  createUser as createUserService,
  updateUser as updateUserService,
  replaceUser as replaceUserService,
  deleteUser as deleteUserService,
} from "../services/user.service.js";

/**
 * Controller for getting users with optional filtering.
 * Handles HTTP request/response and delegates to service layer.
 *
 * @param req - Express request object with query parameters
 * @param res - Express response object
 */
export const getUsers = (req: Request, res: Response) => {
  const { name, email, phone, website, company, city, search, sort, order, page, limit, fields } = req.query;

  const result = getUsersService(
    name as string | undefined,
    email as string | undefined,
    phone as string | undefined,
    website as string | undefined,
    company as string | undefined,
    city as string | undefined,
    search as string | undefined,
    sort as string | undefined,
    order as string | undefined,
    page as string | undefined,
    limit as string | undefined,
    fields as string | undefined
  );

  return res.json(result);
};

/**
 * Controller for getting a user by ID.
 * Handles HTTP request/response and delegates to service layer.
 *
 * @param req - Express request object with id parameter
 * @param res - Express response object
 */
export const getUserById = (req: Request, res: Response) => {
  const { id } = req.params;

  const user = getUserByIdService(Number(id));

  return res.json(user);
};

/**
 * Controller for creating a new user.
 * Handles HTTP request/response and delegates to service layer.
 *
 * @param req - Express request object with user data in body
 * @param res - Express response object
 */
export const createUser = (req: Request, res: Response) => {
  const { name, email, phone, website, company, city } = req.body;

  const newUser = createUserService(name, email, phone, website, company, city);

  return res.status(201).json(newUser);
};

/**
 * Controller for updating a user partially.
 * Handles HTTP request/response and delegates to service layer.
 *
 * @param req - Express request object with id parameter and update data in body
 * @param res - Express response object
 */
export const updateUser = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, phone, website, company, city } = req.body;

  const updatedUser = updateUserService(Number(id), name, email, phone, website, company, city);

  return res.json(updatedUser);
};

/**
 * Controller for replacing a user completely.
 * Handles HTTP request/response and delegates to service layer.
 *
 * @param req - Express request object with id parameter and replacement data in body
 * @param res - Express response object
 */
export const replaceUser = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, phone, website, company, city } = req.body;

  const updatedUser = replaceUserService(Number(id), name, email, phone, website, company, city);

  return res.json(updatedUser);
};

/**
 * Controller for deleting a user.
 * Handles HTTP request/response and delegates to service layer.
 *
 * @param req - Express request object with id parameter
 * @param res - Express response object
 */
export const deleteUser = (req: Request, res: Response) => {
  const { id } = req.params;

  deleteUserService(Number(id));

  return res.status(204).send();
};