import axios from "axios";
import Cookies from "js-cookie";
import {
  CHECKEMAILID_API,
  LOGIN_API,
  MAIN_URL,
  RESETPASSWORD_API,
  SIGNUP_API,
  VERIFYLINK_API,
  GET_ALL_USER_API,
  UPDATE_USER_STATUS_API,
  GET_ALL_STATE_API,
  ADD_STATE_API,
  UPDATE_STATE_API,
  GET_ALL_CITY_API,
  ADD_CITY_API,
  UPDATE_CITY_API,
  GET_CITY_BY_STATE_ID_API,
  CHANGE_CITY_STATUS_API,
  GET_ALL_VENUE_API,
  ADD_VENUE_API,
  UPDATE_VENUE_API,
  DELETE_VENUE_API,
  GET_VENUE_BY_CITY_ID_API,
  GET_ALL_CATEGORY_API,
  ADD_CATEGORY_API,
  UPDATE_CATEGORY_API,
  DELETE_CATEGORY_API,
  GET_ALL_EVENT_API,
  ADD_EVENT_API,
  UPDATE_EVENT_API,
  DELETE_EVENT_API,
  GET_ALL_EVENT_DAY_API,
  ADD_EVENT_DAY_API,
  UPDATE_EVENT_DAY_API,
  DELETE_EVENT_DAY_API,
  GET_EVENT_DAY_BY_EVENT_ID_API,
  GET_ALL_EVENT_SCHEDULE_API,
  ADD_EVENT_SCHEDULE_API,
  UPDATE_EVENT_SCHEDULE_API,
  DELETE_EVENT_SCHEDULE_API,
  GET_EVENT_SCHEDULE_BY_DAY_ID_API,
  GET_ALL_EVENT_PRESENTER_API,
  ADD_EVENT_PRESENTER_API,
  UPDATE_EVENT_PRESENTER_API,
  DELETE_EVENT_PRESENTER_API,
  GET_EVENT_PRESENTER_BY_SESSION_ID_API,
  GET_APP_SETTINGS_API,
  UPDATE_APP_SETTINGS_API,
  GET_ALL_SPONSOR_API,
  ADD_SPONSOR_API,
  UPDATE_SPONSOR_API,
  DELETE_SPONSOR_API,
  GET_ALL_BLOG_API,
  ADD_BLOG_API,
  UPDATE_BLOG_API,
  DELETE_BLOG_API,
  GET_ALL_CONTACT_US_API,
  GET_ALL_CUPONCODE_API,
  ADD_CUPONCODE_API,
  UPDATE_CUPONCODE_API,
  GET_ALL_ORDER_API,
  GET_INCOME_API,
  GET_DAYWISE_INCOME_API,
  GET_LOGIN_STATS_API,
  GET_TOTAL_COUNT_API,
  GET_REVIEW_BY_EVENT_ID_API,
  GET_THEME_API,
  UPDATE_THEME_API,
  GET_APP_SETTINGS_API_FAVICON,
  GET_ALL_EVENT_SPONSOR_API,
  ADD_EVENT_SPONSOR_API,
  UPDATE_EVENT_SPONSOR_API,
  DELETE_EVENT_SPONSOR_API,
  GET_EVENT_SPONSOR_BY_EVENT_ID_API,
  GET_ALL_POPUP_IMAGE_API,
  ADD_POPUP_IMAGE_API,
  UPDATE_POPUP_IMAGE_API,
  GET_EVENT_TICKET_API,
  GET_ORDER_BY_ID_API,
  CHANGEPASSEORD_API,
  GET_ALL_ADMIN_API,
  CREATE_ROLE,
  GET_ALL_ROLE,
  UPDATE_ROLE_ID,
  CREATE_SCREEN,
  UPDATE_SCREEN,
  GET_ALL_SCREENS,
  CREATE_TICKET_CLASS_API,
  SAVE_TICKET_TEMPLATE_API,
  GET_TICKET_TEMPLATE_API,
  DELETE_TICKET_TEMPLATE_API,
  DUPLICATE_TICKET_TEMPLATE_API,
  GET_TICKET_TEMPLATE_BY_ID_API,
  GET_CATEGORY_API,
  GET_CITY_API,
  MAIN_API,
  GET_COUNT_API,
  GET_FEATURED_EVENT_API,
  GET_LATEST_BLOG_API,
  GET_STATE_API,
  GET_SPONSOR_API,
  VERIFY_TOKEN_API,
  UPDATE_PROFILE_API,
  GET_USER_BY_PHONE_API,
  GET_ME_API,
} from "../../constant";
// import { PERMISSION } from '../actions/action.js'
// import { useDispatch } from 'react-redux'

axios.interceptors.request.use(
  (config) => {
    // Skip authorization if explicitly disabled
    if (config.skipAuth) {
      return config;
    }
    const token = Cookies.get("token");
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  (response) => response,
  async (err) => {
    const originalRequest = err.config;

    // Handle 401 Unauthorized - token expired or invalid
    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      console.error("🔒 Authentication failed: Token invalid or expired");

      // CRITICAL: Clear ALL auth data on 401
      Cookies.remove("token");
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      localStorage.removeItem("selectedEvent");

      // Force redirect to login - user must authenticate again via API
      window.location.href = "/login";

      return Promise.reject(err);
    }

    // Handle 403 Forbidden - insufficient permissions
    if (err.response?.status === 403) {
      console.error("🚫 Access forbidden: Insufficient permissions");
      return Promise.reject(err);
    }

    if (err.response?.status === 402 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = Cookies.get("refreshToken");

        const res = await axios.post(`${MAIN_URL}/api/admin/refreshtoken`, {
          refreshToken,
        });

        const accessToken = res.data.info;

        Cookies.set("token", accessToken, { sameSite: "Strict", secure: true });

        // Retry the original request with the new token
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return axios(originalRequest);
      } catch (refresherr) {
        console.error("Token refresh failed, redirecting to login");
        Cookies.remove("token");
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
    }

    return Promise.reject(err);
  }
);

// /* Get All General Seetings  */
// export const getGeneralSettings = () =>
//   axios.get(MAIN_URL + GET_GENERAL_SETTINGS_API, {
//     headers: { Authorization: `Bearer ${Cookies.get('accessToken')}` },
//   })

/* ---------------------------- ALL GENERAL SETTINGS API ---------------------------- */

export const loginapi = (data) =>
  console.log("Logging in with data:", data) ||
  axios.post(MAIN_URL + LOGIN_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

// Sends POST request to: http://localhost:5000/api/admin/login
// Request body: { email: "organizer@company.com", password: "******" }

export const signupapi = (data) =>
  axios.post(MAIN_URL + SIGNUP_API, data, { skipAuth: true });
export const checkemailidapi = (data) =>
  axios.post(MAIN_URL + CHECKEMAILID_API, data, { skipAuth: true });
export const verifylinkapi = (data) =>
  axios.post(MAIN_URL + VERIFYLINK_API, data, { skipAuth: true });
export const resetpasswordapi = (data) =>
  axios.post(MAIN_URL + RESETPASSWORD_API, data, { skipAuth: true });
export const ChangePasswordapi = (data) =>
  axios.post(MAIN_URL + CHANGEPASSEORD_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

// Verify JWT token
export const verifyTokenApi = (data) =>
  axios.post(MAIN_URL + VERIFY_TOKEN_API, data);

// Update user profile
export const updateProfileApi = (data) =>
  axios.put(MAIN_URL + UPDATE_PROFILE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

// Get user by phone number
export const getUserByPhoneApi = (data) =>
  axios.post(MAIN_URL + GET_USER_BY_PHONE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

// Get current logged in user
export const getMeApi = () =>
  axios.get(MAIN_URL + GET_ME_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- END GENERAL SETTINGS API ---------------------------- */

/* ---------------------------- ALL User API ---------------------------- */
export const getAllUserApi = () =>
  axios.get(MAIN_URL + GET_ALL_USER_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getAllAdminApi = () =>
  axios.get(MAIN_URL + GET_ALL_ADMIN_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateUserStatusApi = (data) =>
  axios.post(MAIN_URL + UPDATE_USER_STATUS_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateUserDataApi = (data) =>
  // console.log("Updating user with ID:", "Data:", data) ||
  axios.put(`${MAIN_URL}/api/admin/user/updateuser/${data?.id}`, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- END User API ---------------------------- */

/* ---------------------------- ALL State API ---------------------------- */
export const getAllStateApi = () => axios.get(MAIN_URL + GET_ALL_STATE_API);

export const addStateApi = (data) =>
  axios.post(MAIN_URL + ADD_STATE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateStateApi = (data) =>
  axios.post(MAIN_URL + UPDATE_STATE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END State API ---------------------------- */

/* ---------------------------- ALL City API ---------------------------- */
export const getAllCityApi = () => axios.get(MAIN_URL + GET_ALL_CITY_API);

export const addCityApi = (data) =>
  axios.post(MAIN_URL + ADD_CITY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateCityApi = (data) =>
  axios.post(MAIN_URL + UPDATE_CITY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const changeCityStatusApi = (data) =>
  axios.post(MAIN_URL + CHANGE_CITY_STATUS_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getCityByStateIdApi = (data) =>
  axios.post(MAIN_URL + GET_CITY_BY_STATE_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- END City API ---------------------------- */

/* ---------------------------- ALL Venue API ---------------------------- */
export const getAllVenueApi = () => axios.get(MAIN_URL + GET_ALL_VENUE_API);

export const addVenueApi = (data) =>
  axios.post(MAIN_URL + ADD_VENUE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
export const updateVenueApi = (data) =>
  axios.post(MAIN_URL + UPDATE_VENUE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
export const deleteVenueApi = (data) =>
  axios.post(MAIN_URL + DELETE_VENUE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
export const getVenueByCityIdApi = (data) =>
  axios.post(MAIN_URL + GET_VENUE_BY_CITY_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- END Venue API ---------------------------- */

/* ---------------------------- ALL Category API ---------------------------- */
export const getAllCategoryApi = () =>
  axios.get(MAIN_URL + GET_ALL_CATEGORY_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addCategoryApi = (data) =>
  axios.post(MAIN_URL + ADD_CATEGORY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateCategoryApi = (data) =>
  axios.post(MAIN_URL + UPDATE_CATEGORY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteCategoryApi = (data) =>
  axios.post(MAIN_URL + DELETE_CATEGORY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Category API ---------------------------- */

/* ---------------------------- ALL Event API ---------------------------- */
export const getAllEventApi = () =>
  axios.get(MAIN_URL + GET_ALL_EVENT_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addEventApi = (data) =>
  axios.post(MAIN_URL + ADD_EVENT_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateEventApi = (data) =>
  axios.post(MAIN_URL + UPDATE_EVENT_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteEventApi = (data) =>
  axios.post(MAIN_URL + DELETE_EVENT_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getReviewByEventIdApi = (data) =>
  axios.post(MAIN_URL + GET_REVIEW_BY_EVENT_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getEventTicketApi = (data) =>
  axios.post(MAIN_URL + GET_EVENT_TICKET_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Event API ---------------------------- */

/* ---------------------------- ALL Event Day API ---------------------------- */
export const getAllEventDayApi = () =>
  axios.get(MAIN_URL + GET_ALL_EVENT_DAY_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addEventDayApi = (data) =>
  axios.post(MAIN_URL + ADD_EVENT_DAY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateEventDayApi = (data) =>
  axios.post(MAIN_URL + UPDATE_EVENT_DAY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteEventDayApi = (data) =>
  axios.post(MAIN_URL + DELETE_EVENT_DAY_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getEventDayByEventIdApi = (data) =>
  axios.post(MAIN_URL + GET_EVENT_DAY_BY_EVENT_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Event Day API ---------------------------- */

/* ---------------------------- ALL Event Schedule API ---------------------------- */
export const getAllEventScheduleApi = () =>
  axios.get(MAIN_URL + GET_ALL_EVENT_SCHEDULE_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addEventScheduleApi = (data) =>
  axios.post(MAIN_URL + ADD_EVENT_SCHEDULE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateEventScheduleApi = (data) =>
  axios.post(MAIN_URL + UPDATE_EVENT_SCHEDULE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteEventScheduleApi = (data) =>
  axios.post(MAIN_URL + DELETE_EVENT_SCHEDULE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getEventScheduleByDayIdApi = (data) =>
  axios.post(MAIN_URL + GET_EVENT_SCHEDULE_BY_DAY_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Event Schedule API ---------------------------- */

/* ---------------------------- ALL Event Presenter API ---------------------------- */
export const getAllEventPresenterApi = () =>
  axios.get(MAIN_URL + GET_ALL_EVENT_PRESENTER_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addEventPresenterApi = (data) =>
  axios.post(MAIN_URL + ADD_EVENT_PRESENTER_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateEventPresenterApi = (data) =>
  axios.post(MAIN_URL + UPDATE_EVENT_PRESENTER_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteEventPresenterApi = (data) =>
  axios.post(MAIN_URL + DELETE_EVENT_PRESENTER_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getEventPresenterBySessionIdApi = (data) =>
  axios.post(MAIN_URL + GET_EVENT_PRESENTER_BY_SESSION_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Event Presenter API ---------------------------- */

/* ---------------------------- ALL App Settings API ---------------------------- */
export const getAppSettingsApi = () =>
  axios.get(MAIN_URL + GET_APP_SETTINGS_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateAppSettingsApi = (data) =>
  axios.post(MAIN_URL + UPDATE_APP_SETTINGS_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- END App Settings API ---------------------------- */

/* ---------------------------- ALL Sponsor API ---------------------------- */
export const getAllSponsorApi = () =>
  axios.get(MAIN_URL + GET_ALL_SPONSOR_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addSponsorApi = (data) =>
  axios.post(MAIN_URL + ADD_SPONSOR_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateSponsorApi = (data) =>
  axios.post(MAIN_URL + UPDATE_SPONSOR_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteSponsorApi = (data) =>
  axios.post(MAIN_URL + DELETE_SPONSOR_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ----------------------------  END Sponsor API ---------------------------- */

/* ---------------------------- ALL Blog API ---------------------------- */
export const getAllBlogApi = () =>
  axios.get(MAIN_URL + GET_ALL_BLOG_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addBlogApi = (data) =>
  axios.post(MAIN_URL + ADD_BLOG_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateBlogApi = (data) =>
  axios.post(MAIN_URL + UPDATE_BLOG_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteBlogApi = (data) =>
  axios.post(MAIN_URL + DELETE_BLOG_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Blog API ---------------------------- */

/* ---------------------------- ALL Contact Us API ---------------------------- */
export const getAllContactUsApi = () =>
  axios.get(MAIN_URL + GET_ALL_CONTACT_US_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Contact Us API ---------------------------- */

/* ---------------------------- ALL Cuponcode API ---------------------------- */
export const getAllCuponcodeApi = () =>
  axios.get(MAIN_URL + GET_ALL_CUPONCODE_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addCuponcodeApi = (data) =>
  axios.post(MAIN_URL + ADD_CUPONCODE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateCuponcodeApi = (data) =>
  axios.post(MAIN_URL + UPDATE_CUPONCODE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Cuponcode API ---------------------------- */

/* ---------------------------- ALL Order API ---------------------------- */
export const getAllOrderApi = () =>
  axios.get(MAIN_URL + GET_ALL_ORDER_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getIncomeApi = () =>
  axios.get(MAIN_URL + GET_INCOME_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Order API ---------------------------- */

/* ---------------------------- ALL Dashboard API ---------------------------- */
export const getDaywiseIncomeApi = () =>
  axios.get(MAIN_URL + GET_DAYWISE_INCOME_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getLoginStatsApi = () =>
  axios.get(MAIN_URL + GET_LOGIN_STATS_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getTotalCountApi = () =>
  axios.get(MAIN_URL + GET_TOTAL_COUNT_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Dashboard API ---------------------------- */

/* ---------------------------- ALL Theme API ---------------------------- */
export const getThemeApi = () =>
  axios.get(MAIN_URL + GET_THEME_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateThemeApi = (data) =>
  axios.post(MAIN_URL + UPDATE_THEME_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Theme API ---------------------------- */
export const getAppSettings = () =>
  axios.get(MAIN_URL + GET_APP_SETTINGS_API_FAVICON);

/* ---------------------------- ALL Event Sponsor API ---------------------------- */
export const getAllEventSponsorApi = () =>
  axios.get(MAIN_URL + GET_ALL_EVENT_SPONSOR_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addEventSponsorApi = (data) =>
  axios.post(MAIN_URL + ADD_EVENT_SPONSOR_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateEventSponsorApi = (data) =>
  axios.post(MAIN_URL + UPDATE_EVENT_SPONSOR_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const deleteEventSponsorApi = (data) =>
  axios.post(MAIN_URL + DELETE_EVENT_SPONSOR_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getEventSponsorByEventIdApi = (data) =>
  axios.post(MAIN_URL + GET_EVENT_SPONSOR_BY_EVENT_ID_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- END Event Sponsor API ---------------------------- */

/* ---------------------------- ALL Popup Image API ---------------------------- */
export const getAllPopupImageApi = () =>
  axios.get(MAIN_URL + GET_ALL_POPUP_IMAGE_API, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const addPopupImageApi = (data) =>
  axios.post(MAIN_URL + ADD_POPUP_IMAGE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updatePopupImageApi = (data) =>
  axios.post(MAIN_URL + UPDATE_POPUP_IMAGE_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });
/* ---------------------------- END Popup Image API ---------------------------- */

export const getOrderByIdApi = (id) => {
  return axios.post(
    MAIN_URL + GET_ORDER_BY_ID_API,
    { id },
    {
      headers: { Authorization: `Bearer ${Cookies.get("token")}` },
    }
  );
};

/* ---------------------------- role ACESS CONTROL ---------------------------- */

export const createroleApi = (data) =>
  axios.post(MAIN_URL + CREATE_ROLE, data, {
    // headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getAllRoleApi = () =>
  axios.get(MAIN_URL + GET_ALL_ROLE, {
    // headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateRoleByIdApi = (data) =>
  axios.put(`${MAIN_URL}/api/roles/updaterolebyid/${data?.id}`, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- SCREEN MANAGEMENT ---------------------------- */

export const createScreenApi = (data) =>
  axios.post(MAIN_URL + CREATE_SCREEN, data, {
    // headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const updateScreenByIdApi = (data) =>
  console.log("Updating screen with ID:", "Data:", data) ||
  axios.put(`${MAIN_URL}/api/screens/update_screen/${data?.id}`, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

export const getAllScreensApi = () =>
  axios.get(MAIN_URL + GET_ALL_SCREENS, {
    // headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- TICKET CLASS API ---------------------------- */

export const ticketclassApi = (data) =>
  axios.post(MAIN_URL + CREATE_TICKET_CLASS_API, data, {
    headers: { Authorization: `Bearer ${Cookies.get("token")}` },
  });

/* ---------------------------- TICKET TEMPLATE--------------------------- */

export const saveTicketTemplateApi = (templateData) => {
  if (templateData._id) {
    return axios.put(
      `${MAIN_URL}${SAVE_TICKET_TEMPLATE_API}/${templateData._id}`,
      templateData
    );
  } else {
    return axios.post(`${MAIN_URL}${SAVE_TICKET_TEMPLATE_API}`, templateData);
  }
};

export const getTicketTemplateByIdApi = (templateId) =>
  axios.get(`${MAIN_URL}${GET_TICKET_TEMPLATE_BY_ID_API}/${templateId}`);

export const getTicketTemplateApi = () =>
  axios.get(MAIN_URL + GET_TICKET_TEMPLATE_API, {});

export const deleteTicketTemplateApi = (templateId) =>
  axios.delete(`${MAIN_URL}${DELETE_TICKET_TEMPLATE_API}/${templateId}`);

export const duplicateTicketTemplateApi = (templateId) =>
  axios.post(
    `${MAIN_URL}${DUPLICATE_TICKET_TEMPLATE_API}/${templateId}/duplicate`
  );

export const getCategory = () => axios.get(MAIN_API + GET_CATEGORY_API);
export const getCity = () => axios.get(MAIN_API + GET_CITY_API);
export const getCount = () => axios.get(MAIN_API + GET_COUNT_API);
export const getFeaturedEvent = () =>
  axios.get(MAIN_API + GET_FEATURED_EVENT_API);
export const getLatestBlog = () => axios.get(MAIN_API + GET_LATEST_BLOG_API);
export const getState = () => axios.get(MAIN_API + GET_STATE_API);
export const getCityByStateId = (data) =>
  axios.post(MAIN_API + GET_CITY_BY_STATE_ID_API, data);
export const getVenueByCityId = (data) =>
  axios.post(MAIN_API + GET_VENUE_BY_CITY_ID_API, data);
export const getSponsor = () => axios.get(MAIN_API + GET_SPONSOR_API);
