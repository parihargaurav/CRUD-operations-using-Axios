import axios from "axios";

const api = axios.create({
  // axios instance
  baseURL: "https://jsonplaceholder.typicode.com",
});

// get method
export const getPosts = () => {
  return api.get("/posts");
};

// delete method
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`); // the post we want to delete is dynamic
};

//post method
export const postData = (post) => {
  return api.post("/posts", post);
};

//put method
export const updateData = (id, post) => {
  return api.put(`/posts/${id}`, post); // the post we want to update is dynamic
};
