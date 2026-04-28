import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { UserState, User, ApiResponse } from '../utils/types';
import { authAPI } from '../api/auth';
import Taro from '@tarojs/taro';
import { STORAGE_KEYS } from '../utils/constants';

const initialState: UserState = {
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  profile: null
};

export const loginWithWechat = createAsyncThunk(
  'user/loginWithWechat',
  async (_, { rejectWithValue }) => {
    try {
      const { code } = await Taro.login();
      const response = await authAPI.wechatLogin(code);
      const { token, user } = response.data;
      
      await Taro.setStorage({ key: STORAGE_KEYS.AUTH_TOKEN, data: token });
      await Taro.setStorage({ key: STORAGE_KEYS.USER_PROFILE, data: user });
      
      return { token, user };
    } catch (error: any) {
      return rejectWithValue(error.message || '登录失败');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async (profileData: Partial<User>, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { user: UserState };
      const response = await authAPI.updateProfile(state.user.profile!._id, profileData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '更新失败');
    }
  }
);

export const checkAuthStatus = createAsyncThunk(
  'user/checkAuthStatus',
  async (_, { rejectWithValue }) => {
    try {
      const token = await Taro.getStorage({ key: STORAGE_KEYS.AUTH_TOKEN });
      if (token.data) {
        const profile = await authAPI.getProfile();
        return { token: token.data, user: profile.data };
      }
      return null;
    } catch (error) {
      return null;
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.profile = null;
      state.error = null;
      Taro.removeStorage({ key: STORAGE_KEYS.AUTH_TOKEN });
      Taro.removeStorage({ key: STORAGE_KEYS.USER_PROFILE });
    },
    clearError: (state) => {
      state.error = null;
    },
    setProfile: (state, action: PayloadAction<User>) => {
      state.profile = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginWithWechat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithWechat.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.profile = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginWithWechat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        if (action.payload) {
          state.token = action.payload.token;
          state.profile = action.payload.user;
          state.isAuthenticated = true;
        }
      });
  }
});

export const { logout, clearError, setProfile } = userSlice.actions;
export default userSlice.reducer;
