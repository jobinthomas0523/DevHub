import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";

//Register
export const registerAPI = async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/api/users/register`,reqBody)
}

//Login
export const loginAPI = async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/api/users/login`,reqBody)
}

// //Create Post
// export const createPostAPI = async (reqBody) => {
//   return await commonAPI(
//     "POST",
//     `${serverURL}/api/posts/create`,
//     reqBody
//   );
// };


//Get All POST
export const getPostsAPI = async () => {
    const token = localStorage.getItem("token")
    const reqHeader = {
         "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
    }
  return await commonAPI(
    "GET",
    `${serverURL}/api/posts/all`,"",reqHeader
  );
};


//Like Post
export const likePostAPI = async (id) => {

  return await commonAPI(

    "PUT",

    `${serverURL}/api/posts/like/${id}`,

    {},

    {

      Authorization: `Bearer ${localStorage.getItem("token")}`,

      "Content-Type": "application/json"

    }

  );

};


//Comment Post API
export const commentPostAPI = async (id, body) => {
  const token = localStorage.getItem("token");

  return await commonAPI(
    "POST",
    `${serverURL}/api/posts/comment/${id}`,
    body,
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  );
};

//Create Post
export const createPostAPI = async (body) => {
  const token = localStorage.getItem("token");

  return await commonAPI(
    "POST",
    `${serverURL}/api/posts/create`,
    body,
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  );
};


//Update Post
export const updatePostAPI = async (id, body) => {
  const token = localStorage.getItem("token");

  return await commonAPI(
    "PUT",
    `${serverURL}/api/posts/update/${id}`,
    body,
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  );
};

//Delete Post
export const deletePostAPI = async (id) => {
  const token = localStorage.getItem("token");

  return await commonAPI(
    "DELETE",
    `${serverURL}/api/posts/delete/${id}`,
    {},
    {
      Authorization: `Bearer ${token}`
    }
  );
};


//get all experts in user
export const getExpertsAPI = async () => {
  return await commonAPI(
    "GET",
    `${serverURL}/api/users/experts/all`,
    "",
    {}
  );
};

//get user profile
export const getProfileAPI = async () => {

  const token = localStorage.getItem("token");

  return await commonAPI(
    "GET",
    `${serverURL}/api/users/profile`,
    "",
    {
      Authorization: `Bearer ${token}`
    }
  );
};


//update user profile
export const updateProfileAPI = async (
  body
) => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "PUT",

    `${serverURL}/api/users/profile/update`,

    body,

    {

      Authorization: `Bearer ${token}`,

      "Content-Type": "multipart/form-data"

    }

  )

}

// CREATE HIRE REQUEST

export const createHireRequestAPI = async (
  body
) => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "POST",

    `${serverURL}/api/hire/create`,

    body,

    {

      Authorization: `Bearer ${token}`,

      "Content-Type": "application/json"

    }

  )

}


// GET EXPERT REQUESTS

export const getExpertRequestsAPI = async () => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "GET",

    `${serverURL}/api/hire/expert`,

    "",

    {

      Authorization: `Bearer ${token}`

    }

  )

}


// UPDATE REQUEST STATUS

export const updateRequestStatusAPI = async (
  id,
  body
) => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "PUT",

    `${serverURL}/api/hire/status/${id}`,

    body,

    {

      Authorization: `Bearer ${token}`,

      "Content-Type": "application/json"

    }

  )

}
// GET EXPERT PROJECTS
export const getExpertProjectsAPI = async () => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "GET",

    `${serverURL}/api/projects/expert`,

    "",

    {
      Authorization: `Bearer ${token}`
    }

  )

}

// GET USER PROJECTS
export const getUserProjectsAPI = async () => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "GET",

    `${serverURL}/api/projects/user`,

    "",

    {

      Authorization: `Bearer ${token}`

    }

  )

}

// UPDATE PROJECT PROGRESS
export const updateProjectProgressAPI = async (
  id,
  body
) => {

  const token = localStorage.getItem("token")

  return await commonAPI(

    "PUT",

    `${serverURL}/api/projects/progress/${id}`,

    body,

    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }

  )

}



//GET CONVERSATIONS


export const getConversationsAPI = async (
  reqHeader
) => {

  return await commonAPI(

    "GET",

    `${serverURL}/api/chat/conversations`,

    "",

    reqHeader

  )

}


// GET MESSAGES
export const getMessagesAPI = async (

  conversationId,

  reqHeader

) => {

  return await commonAPI(

    "GET",

    `${serverURL}/api/chat/messages/${conversationId}`,

    "",

    reqHeader

  )

}


//SEND MESSAGE
export const sendMessageAPI = async (

  reqBody,

  reqHeader

) => {

  return await commonAPI(

    "POST",

    `${serverURL}/api/chat/message`,

    reqBody,

    reqHeader

  )

}

export const createCheckoutSessionAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST",`${serverURL}/api/projects/create-checkout-session`,reqBody,reqHeader)
}

  export const getAdminDashboardAPI = async (reqHeader) => {
  return await commonAPI("GET",`${serverURL}/api/admin/dashboard`,"",reqHeader)

}

// ADMIN - GET ALL USERS

export const getAllUsersAPI = async (
  reqHeader
) => {

  return await commonAPI(

    "GET",

    `${serverURL}/api/admin/users`,

    "",

    reqHeader

  )

}


// ADMIN - BLOCK USER

export const blockUserAPI = async (
  userId,
  reqHeader
) => {

  return await commonAPI(

    "PUT",

    `${serverURL}/api/admin/block-user/${userId}`,

    {},

    reqHeader

  )

}

// ADMIN - DELETE USER

export const deleteUserAPI = async (
  userId,
  reqHeader
) => {

  return await commonAPI(

    "DELETE",

    `${serverURL}/api/admin/delete-user/${userId}`,

    {},

    reqHeader

  )

}

// ADMIN DELETE POST
export const adminDeletePostAPI = async (
  id,
  reqHeader
) => {

  return await commonAPI(

    "DELETE",

    `${serverURL}/api/posts/delete/${id}`,

    {},

    reqHeader

  )

}

//ADMIN - GET ALL PROJECTS

export const getAllProjectsAPI = async (reqHeader) => {
  return await commonAPI("GET",`${serverURL}/api/projects/all`,"",reqHeader)
}

//ADMIN REVENUE
export const getRevenueAPI = async () => {
  return await commonAPI("GET",`${serverURL}/api/admin/revenue`);
};