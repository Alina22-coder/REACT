const baseUrl = "https://jsonplaceholder.typicode.com";

// export const userService = {
//   getAllUser: async (): Promise<IUser[]> => {
//     const users = await fetch(baseUrl + "/users").then((value) => value.json());
//     console.log(users);
//     return users;
//   },
// };

// export const postService = {};

export const getAll = async <T>(endpoint: string) => {
  const responseResult = await fetch(`${baseUrl}${endpoint}`).then((response) =>
    response.json(),
  );
  console.log(responseResult);
  return responseResult as T;
};
