import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { STATUSES } from "../utils/constants";
import { weatherApiCall } from "../services/common";

// ====== Thunk function declaration ========
export const getWeatherData = createAsyncThunk(
  "weatherData",
  async (search: any) => {
    const res = await weatherApiCall(search);
    return res;
  }
);

// ========= weather data slice ==============
const weatherDataSlice = createSlice({
  name: "weather/data",
  initialState: {
    response: {},
    status: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getWeatherData.pending, (state) => {
        state.status = STATUSES.LOADING;
      })
      .addCase(getWeatherData.fulfilled, (state, action) => {
        if (action.payload.status === 200 || action.payload.status === 201) {
          state.response = action.payload.data;
          state.status = STATUSES.IDLE;
        } else {
          state.response = action.payload.data;
          state.status = STATUSES.ERROR;
        }
      })
      .addCase(getWeatherData.rejected, (state) => {
        state.status = STATUSES.ERROR;
      });
  },
});
export default weatherDataSlice.reducer;

// ====== thunks =======
