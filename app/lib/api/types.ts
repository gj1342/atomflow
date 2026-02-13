export interface ApiUser {
  _id: string;
  username?: string;
  email?: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserPayload {
  username?: string;
  email: string;
  password: string;
}

export interface UpdateUserPayload {
  _id: string;
  username?: string;
  email?: string;
  password?: string;
  avatar?: string;
}

export interface QueryOptions {
  fields?: string;
  limit?: number;
  sort?: string;
  order?: "asc" | "desc";
  filter?: string;
  populate?: string;
}
