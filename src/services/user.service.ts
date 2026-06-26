import { User } from "../types/user.type.js";
import { users } from "../data/users.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { ConflictError } from "../errors/ConflictError.js";

/**
 * Retrieves users with optional filtering, sorting, pagination, and field selection.
 *
 * @param name - Filter by user name (case-insensitive partial match)
 * @param email - Filter by email (case-insensitive partial match)
 * @param phone - Filter by phone (case-insensitive partial match)
 * @param website - Filter by website (case-insensitive partial match)
 * @param company - Filter by company (case-insensitive partial match)
 * @param city - Filter by city (case-insensitive partial match)
 * @param search - Search across all fields (case-insensitive)
 * @param sort - Sort by field name (case-insensitive)
 * @param order - Sort order: 'asc' or 'desc'
 * @param page - Page number for pagination
 * @param limit - Number of items per page
 * @param fields - Comma-separated list of fields to return
 * @returns Array of users or partial users if fields specified
 */
export const getUsers = (
  name?: string,
  email?: string,
  phone?: string,
  website?: string,
  company?: string,
  city?: string,
  search?: string,
  sort?: string,
  order?: string,
  page?: string,
  limit?: string,
  fields?: string
): User[] | Partial<User>[] => {
  let result: User[] = users;

  if (name) {
    result = result.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  if (email) {
    result = result.filter((user) =>
      user.email.toLowerCase().includes(email.toLowerCase())
    );
  }

  if (phone) {
    result = result.filter((user) =>
      user.phone.toLowerCase().includes(phone.toLowerCase())
    );
  }

  if (website) {
    result = result.filter((user) =>
      user.website.toLowerCase().includes(website.toLowerCase())
    );
  }

  if (company) {
    result = result.filter((user) =>
      user.company.toLowerCase().includes(company.toLowerCase())
    );
  }

  if (city) {
    result = result.filter((user) =>
      user.city.toLowerCase().includes(city.toLowerCase())
    );
  }

  if (sort) {
    const sortField = sort.toLowerCase() as keyof User;
    result = result.sort((a, b) => {
      const fieldA = a[sortField];
      const fieldB = b[sortField];

      if (fieldA < fieldB) return -1;
      if (fieldA > fieldB) return 1;
      return 0;
    });
  }

  if (order) {
    const orderDirection = order.toLowerCase();
    if (orderDirection === "desc") {
      result = result.reverse();
    }
  }

  if (page) {
    const pageNumber = Number(page);
    const itemsPerPage = limit ? Number(limit) : 10;
    const startIndex = (pageNumber - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    result = result.slice(startIndex, endIndex);
  }

  if (limit) {
    const itemsPerPage = Number(limit);
    result = result.slice(0, itemsPerPage);
  }

  if (search) {
    const searchTerm = search.toLowerCase();
    result = result.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.phone.toLowerCase().includes(searchTerm) ||
        user.website.toLowerCase().includes(searchTerm) ||
        user.company.toLowerCase().includes(searchTerm) ||
        user.city.toLowerCase().includes(searchTerm)
    );
  }

  if (fields) {
    const selectedFields = fields
      .split(",")
      .map((field) => field.trim().toLowerCase()) as (keyof User)[];
    const partialResult = result.map((user) => {
      const filteredUser: Partial<User> = {};
      selectedFields.forEach((field) => {
        if (field in user) {
          (filteredUser as any)[field] = user[field];
        }
      });
      return filteredUser;
    });
    return partialResult;
  }

  return result;
};

/**
 * Retrieves a user by their ID.
 *
 * @param id - The user ID
 * @returns The user object
 * @throws {NotFoundError} If user with given ID does not exist
 */
export const getUserById = (id: number): User => {
  const user = users.find((user) => user.id === id);
  if (!user) {
    throw new NotFoundError("User not found");
  }
  return user;
};

/**
 * Creates a new user.
 *
 * @param name - User's name
 * @param email - User's email (must be unique)
 * @param phone - User's phone number
 * @param website - User's website
 * @param company - User's company
 * @param city - User's city
 * @returns The newly created user
 * @throws {ConflictError} If email already exists
 */
export const createUser = (
  name: string,
  email: string,
  phone: string,
  website: string,
  company: string,
  city: string
): User => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email.toLowerCase() === normalizedEmail
  );

  if (existingUser) {
    throw new ConflictError("User with this email already exists");
  }

  const newUser: User = {
    id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    website: website.trim(),
    company: company.trim(),
    city: city.trim(),
  };

  users.push(newUser);

  return newUser;
};

/**
 * Updates an existing user partially.
 *
 * @param id - The user ID to update
 * @param name - Optional new name
 * @param email - Optional new email (must be unique)
 * @param phone - Optional new phone
 * @param website - Optional new website
 * @param company - Optional new company
 * @param city - Optional new city
 * @returns The updated user
 * @throws {NotFoundError} If user with given ID does not exist
 * @throws {ConflictError} If email already exists for another user
 */
export const updateUser = (
  id: number,
  name?: string,
  email?: string,
  phone?: string,
  website?: string,
  company?: string,
  city?: string
): User => {
  const user = users.find((user) => user.id === id);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  if (name !== undefined) {
    user.name = name.trim();
  }

  if (email !== undefined) {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.id !== user.id
    );

    if (existingUser) {
      throw new ConflictError("User with this email already exists");
    }

    user.email = normalizedEmail;
  }

  if (phone !== undefined) {
    user.phone = phone.trim();
  }

  if (website !== undefined) {
    user.website = website.trim();
  }

  if (company !== undefined) {
    user.company = company.trim();
  }

  if (city !== undefined) {
    user.city = city.trim();
  }

  return user;
};

/**
 * Replaces an existing user completely.
 *
 * @param id - The user ID to replace
 * @param name - New name
 * @param email - New email (must be unique)
 * @param phone - New phone
 * @param website - New website
 * @param company - New company
 * @param city - New city
 * @returns The replaced user
 * @throws {NotFoundError} If user with given ID does not exist
 * @throws {ConflictError} If email already exists for another user
 */
export const replaceUser = (
  id: number,
  name: string,
  email: string,
  phone: string,
  website: string,
  company: string,
  city: string
): User => {
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    throw new NotFoundError("User not found");
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) =>
      user.email.toLowerCase() === normalizedEmail && user.id !== id
  );

  if (existingUser) {
    throw new ConflictError("User with this email already exists");
  }

  const updatedUser: User = {
    id,
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    website: website.trim(),
    company: company.trim(),
    city: city.trim(),
  };

  users[userIndex] = updatedUser;

  return updatedUser;
};

/**
 * Deletes a user by their ID.
 *
 * @param id - The user ID to delete
 * @throws {NotFoundError} If user with given ID does not exist
 */
export const deleteUser = (id: number): void => {
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    throw new NotFoundError("User not found");
  }

  users.splice(userIndex, 1);
};
