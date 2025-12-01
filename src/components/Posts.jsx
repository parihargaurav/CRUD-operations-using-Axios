/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { deletePost, getPosts } from "../api/PostApi";
import "../App.css";
import { Form } from "./Form";
export const Posts = () => {
  const [data, setData] = useState([]);
  const [updateDataApi, setUpdateDataApi] = useState({});

  const getPostData = async () => {
    const res = await getPosts();

    console.log(res.data);

    setData(res.data);
  };
  //we need to get data from useEffect

  useEffect(() => {
    getPostData();
  }, []);

  // function to delete Post

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id);
      console.log(res);
      if (res.status === 200) {
        const newUpdatedPosts = data.filter((post) => {
          return post.id !== id;
        });
        setData(newUpdatedPosts);
      } else {
        console.log("something went wrong", res.status);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // function  to update post
  const handleUpdatePost = (post) => {
    setUpdateDataApi(post);
  };

  return (
    <>
      <section className="section-form">
        <Form
          data={data}
          setData={setData}
          updateDataApi={updateDataApi}
          setUpdateDataApi={setUpdateDataApi}
        />
        {/*  passing as props */}
      </section>
      <section className="section-post">
        <ol>
          {data.map((post) => {
            const { id, body, title } = post; // current Element
            return (
              <li key={id}>
                <p>Title: {title}</p>
                <p>Body: {body}</p>
                <button onClick={() => handleUpdatePost(post)}>Edit</button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeletePost(id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
};
