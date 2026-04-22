/***
Api call for the pms...
***/

import axios from "axios";
import { store } from "./../index";

/****
 * @input --> token
 * intercepting all the outgoing request...
 */

/***********************Interceptors*************************/

export const setUpAxiosInterceptors = (token) => {
  axios.interceptors.request.use(
    (config) => {
      let isTrue = store.getState().login.loginSuccess;

      if (isTrue) {
        const token = store.getState().login.token;
        config.headers.Authorization = "Bearer " + token;
      }
      return config;
    },
    function (error) {
      // Do something with request error
      return Promise.reject(error);
    }
  );
};

export const setUpAxiosInterceptorsResponse = () => {
  axios.interceptors.response.use(
    (response) => {
      return response;
    },
    function (error) {
      if (error.response.status === 401) {
      }
      return error.response;
    }
  );
};

let api = "https://i6z1dazbmk.execute-api.us-east-2.amazonaws.com/prod/pms";
// api = process.env.REACT_APP_API_URL;

/************************************Users*************************************************/

//getting all users...

export const getAllusers = (options) => {
  // options.url = `https://b7j7zfgi5k.execute-api.us-east-1.amazonaws.com/prod/v1`;
  return axios(`https://b7j7zfgi5k.execute-api.us-east-1.amazonaws.com/prod/v1`);
};

//adding users to the application
export const addUserApi = (data) => {
  return axios.post(`https://b7j7zfgi5k.execute-api.us-east-1.amazonaws.com/prod/v1-create`, data).then((response) => {
    return response;
  });
};

export const deleteUserApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteByUserId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

/******************************Interceptors Completed************************** */

export const login = (options) => {
  options.url = `https://dssfrodna1.execute-api.us-east-1.amazonaws.com/test/v1-test-validate`;
  return axios(options);
};

export const loginUser = (data) => {
  const { username: loginId, password } = data;

  return axios
    .post(
      "https://b7j7zfgi5k.execute-api.us-east-1.amazonaws.com/prod/v1-validate",
      { loginId, password }
    )
    .then((response) => {
      return response;
    });
};

/************************************Users*************************************************/

//getting all users...

export const getAllInterns = (options) => {
  options.url = `${api}/getAllIntern`;
  return axios(options);
};

//adding users to the application
export const addInternApi = (data) => {
  return axios.post(`${api}/addIntern`, data).then((response) => {
    return response;
  });
};

export const deleteInternApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteInternsByInternId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};
/************************************Goal*************************************************/

//getting all GOAL...
export const getAllGoalApi = (options) => {
  options.url = `${api}/getAllGoal`;
  return axios(options);
};

export const updateGoalApi = (data) => {
  return axios.post(`${api}/updateBucket`, data).then((response) => {
    return response;
  });
};

//adding bucket to the application...
export const addGoalApi = (data) => {
  return axios.post(`${api}/addGoal`, data).then((response) => {
    return response;
  });
};

export const deleteGoalApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteByGoalId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

/************************************Goal Intern*************************************************/

//getting all GOAL...
export const getAllInternGoalApi = (options) => {
  options.url = `${api}/getAllInternGoal`;
  return axios(options);
};

export const getInternGoalByInternIdApi = (data) => {
  if (data) {
    return axios
      .post(`${api}/getInternGoalByInternId`, data)
      .then((response) => {
        return response;
      })
      .catch(function (error) {
        console.log(error);
      });
  }
};

export const deleteInternGoalApi = (data) => {
  return axios
    .post(`${api}/deleteByInternGoalId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

//adding bucket to the application...
export const addInternGoalApi = (data) => {
  return axios.post(`${api}/addInternGoal`, data).then((response) => {
    return response;
  });
};

/************************************ Plan *************************************************/

//getting all plan Action...
export const getAllPlanApi = (options) => {
  options.url = `${api}/getAllPlan`;
  return axios(options);
};

//adding bucket to the application...
export const addPlanApi = (data) => {
  return axios.post(`${api}/addPlan`, data).then((response) => {
    return response;
  });
};

export const deletePlanApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteByPlanId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

/************************************ Plan Intern*************************************************/

//getting all plan Action...

//getting all intern plan Action...
export const getInternPlanApi = (options) => {
  options.url = `${api}/getAllInternPlan`;
  return axios(options);
};

//adding client to the application...
export const getInternPlanByInternIdApi = (data) => {
  if (data) {
    return axios
      .post(`${api}/getInternPlanByInternId`, data)
      .then((response) => {
        return response;
      })
      .catch(function (error) {
        console.log(error);
      });
  }
};

export const deleteInternPlanApi = (data) => {
  return axios
    .post(`${api}/deleteByInternPlanId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

//adding planIntern to the application...
export const addInternPlanApi = (data) => {
  return axios
    .post(`${api}/addInternPlan`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};
/************************************Goal Action*************************************************/

//getting all Goal Action...
export const getAllGoalActionApi = (options) => {
  options.url = `${api}/getAllAction`;
  return axios(options);
};

export const updateGoalActionApi = (data) => {
  return axios.post(`${api}/updateBucket`, data).then((response) => {
    return response;
  });
};

export const deleteGoalActionApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteByActionId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

//adding bucket to the application...
export const addGoalActionApi = (data) => {
  return axios.post(`${api}/addAction`, data).then((response) => {
    return response;
  });
};
/************************************Goal Intern Action*************************************************/

//getting all Intern Goal Action...
export const getAllInternGoalActionApi = (options) => {
  options.url = `${api}/getAllInternAction`;
  return axios(options);
};

export const getInternActionByInternIdApi = (data) => {
  if (data) {
    return axios
      .post(`${api}/getInternActionByInternId`, data)
      .then((response) => {
        return response;
      })
      .catch(function (error) {
        console.log(error);
      });
  }
};

export const deleteInternActionApi = (data) => {
  return axios
    .post(`${api}/deleteByInternActionId`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

//getting all Goal Action...
//adding planIntern to the application...
export const addInternActionApi = (data) => {
  return axios
    .post(`${api}/addInternAction`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

/************************************Job orders*************************************************/

//getting joborder to the application...

export const getAllMentorApi = (options) => {
  options.url = `${api}/getAllMentorMinutes`;
  return axios(options);
};

export const getMentorByInternIdApi = (data) => {
  return axios
    .post(`${api}/getMentorByIntern`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};
//adding joborders to the application...
export const addMentorApi = (data) => {
  return axios.post(`${api}/addMentorMinutes`, data).then((response) => {
    return response;
  });
};

export const deleteMentorApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteMentorById`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

/************************************Candidates*************************************************/

//getting candidates to the application...
export const getAllCandidates = (options) => {
  options.url = `${api}/pms/getAllCandidates`;
  return axios(options);
};

//adding candidates to the application...
export const addCandidateApi = (data) => {
  return axios.post(`${api}/addCandidate`, data).then((response) => {
    return response;
  });
};

/**********************************************************************************************/
export const getAllLov = (options) => {
  options.url = `${api}/allLov`;
  return axios(options);
};

//to add lovs's and update...
export const addLovApi = (data) => {
  return axios
    .post(`${api}/addLov`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

export const deleteLovApi = (data) => {
  data = data.map((e) => parseInt(e));
  return axios
    .post(`${api}/deleteLovs`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

/**********************************************Qbank*********************************************/

let mongoApi =
  "http://pattonqbank-env.eba-bxdcgqbf.us-east-2.elasticbeanstalk.com";
// mongoApi = "http://localhost:5001";

export const getAllQuestionApi = (options) => {
  options.url = `${mongoApi}/getAllQuestions`;
  return axios(options);
};

//to add question's...
export const addQuestionApi = (data) => {
  return axios
    .post(`${mongoApi}/addQuestion`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

export const addJ2eeQuestionApi = (data) => {
  return axios
    .post(`${mongoApi}/addJ2eeQuestion`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

export const addMongoQuestionApi = (data) => {
  return axios
    .post(`${mongoApi}/addMongoQuestion`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

export const addBigDataQuestionApi = (data) => {
  return axios
    .post(`${mongoApi}/addBigDataQuestion`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};

export const deleteJ2eeQuestionsApi = (data) => {
  return axios
    .post(`${mongoApi}/deleteJ2eeQuestions`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};
export const deleteMongoQuestionsApi = (data) => {
  return axios
    .post(`${mongoApi}/deleteMongoQuestions`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};
export const deleteBigDataQuestionsApi = (data) => {
  return axios
    .post(`${mongoApi}/deleteBigDataQuestions`, data)
    .then((response) => {
      return response;
    })
    .catch(function (error) {
      console.log(error);
    });
};
/**********************************************************************************************/

//remainder...

export const triggerRemainderApi = (options) => {
  return axios(`${api}/triggerRemainder`);
};
