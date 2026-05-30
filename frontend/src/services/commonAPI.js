import axios from 'axios'

export const commonAPI = async (httpMethod, url, reqBody, reqHeader) => {
  const reqConfig = {
    method: httpMethod,
    url,
    data: reqBody,
    headers: reqHeader || { "Content-Type": "application/json" }
  };

  try {
    const res = await axios(reqConfig);
    return res; 
  } catch (err) {
    return err.response;
  }
};

export default commonAPI;