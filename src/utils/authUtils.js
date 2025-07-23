export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const getLoggedInUser = () => {
  return JSON.parse(localStorage.getItem("loggedInUser"));
};

export const setLoggedInUser = (user) => {
  localStorage.setItem("loggedInUser", JSON.stringify(user));
};

export const logoutUser = () => {
  localStorage.removeItem("loggedInUser");
};

export const deleteAccount = (email) => {
  const users = getUsers().filter((user) => user.email !== email);
  localStorage.setItem("users", JSON.stringify(users));
  logoutUser();
};