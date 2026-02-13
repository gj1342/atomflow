import { apiClient } from "./client";
import type { ApiUser, CreateUserPayload, UpdateUserPayload, QueryOptions } from "./types";

export async function getUsers(options?: QueryOptions): Promise<ApiUser[]> {
  const params = new URLSearchParams();
  if (options?.fields) params.set("fields", options.fields);
  if (options?.limit) params.set("limit", String(options.limit));
  if (options?.sort) params.set("sort", options.sort);
  if (options?.order) params.set("order", options.order);
  if (options?.filter) params.set("filter", options.filter);
  if (options?.populate) params.set("populate", options.populate);

  const { data } = await apiClient.get<ApiUser[]>(`/user?${params.toString()}`);
  return data;
}

export async function getUser(id: string, options?: Pick<QueryOptions, "fields" | "populate">): Promise<ApiUser> {
  const params = new URLSearchParams();
  if (options?.fields) params.set("fields", options.fields);
  if (options?.populate) params.set("populate", options.populate);

  const query = params.toString();
  const { data } = await apiClient.get<ApiUser>(`/user/${id}${query ? `?${query}` : ""}`);
  return data;
}

export async function createUser(payload: CreateUserPayload): Promise<ApiUser> {
  const { data } = await apiClient.post<ApiUser>("/user", payload);
  return data;
}

export async function updateUser(payload: UpdateUserPayload): Promise<ApiUser> {
  const { data } = await apiClient.put<ApiUser>("/user", payload);
  return data;
}

export async function deleteUser(id: string): Promise<void> {
  await apiClient.delete(`/user/${id}`);
}
