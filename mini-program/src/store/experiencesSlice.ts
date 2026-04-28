import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ExperiencesState, Experience, PaginatedResponse } from '../utils/types';
import { experiencesAPI } from '../api/experiences';

const initialState: ExperiencesState = {
  experiences: [],
  selectedExperience: null,
  filters: {},
  pagination: {
    page: 1,
    limit: 10,
    total: 0
  },
  loading: false,
  error: null
};

export const fetchExperiences = createAsyncThunk(
  'experiences/fetchExperiences',
  async (params: { page?: number; type?: string; tag?: string }, { rejectWithValue }) => {
    try {
      const response = await experiencesAPI.getList(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '获取经验列表失败');
    }
  }
);

export const fetchExperienceDetail = createAsyncThunk(
  'experiences/fetchExperienceDetail',
  async (experienceId: string, { rejectWithValue }) => {
    try {
      const response = await experiencesAPI.getDetail(experienceId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '获取详情失败');
    }
  }
);

export const createExperience = createAsyncThunk(
  'experiences/createExperience',
  async (data: Partial<Experience>, { rejectWithValue }) => {
    try {
      const response = await experiencesAPI.create(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '发布失败');
    }
  }
);

export const likeExperience = createAsyncThunk(
  'experiences/likeExperience',
  async (experienceId: string, { rejectWithValue }) => {
    try {
      const response = await experiencesAPI.like(experienceId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '操作失败');
    }
  }
);

export const searchExperiences = createAsyncThunk(
  'experiences/searchExperiences',
  async (query: string, { rejectWithValue }) => {
    try {
      const response = await experiencesAPI.search(query);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '搜索失败');
    }
  }
);

const experiencesSlice = createSlice({
  name: 'experiences',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<ExperiencesState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1;
    },
    clearFilters: (state) => {
      state.filters = {};
      state.pagination.page = 1;
    },
    clearSelectedExperience: (state) => {
      state.selectedExperience = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExperiences.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExperiences.fulfilled, (state, action) => {
        state.loading = false;
        state.experiences = action.payload.data;
        state.pagination = {
          page: action.payload.page,
          limit: action.payload.limit,
          total: action.payload.total
        };
      })
      .addCase(fetchExperiences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchExperienceDetail.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchExperienceDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedExperience = action.payload;
      })
      .addCase(fetchExperienceDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createExperience.pending, (state) => {
        state.loading = true;
      })
      .addCase(createExperience.fulfilled, (state, action) => {
        state.loading = false;
        state.experiences.unshift(action.payload);
      })
      .addCase(createExperience.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(likeExperience.fulfilled, (state, action) => {
        const index = state.experiences.findIndex(exp => exp._id === action.payload._id);
        if (index !== -1) {
          state.experiences[index] = action.payload;
        }
        if (state.selectedExperience?._id === action.payload._id) {
          state.selectedExperience = action.payload;
        }
      })
      .addCase(searchExperiences.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchExperiences.fulfilled, (state, action) => {
        state.loading = false;
        state.experiences = action.payload.data;
      })
      .addCase(searchExperiences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { setFilters, clearFilters, clearSelectedExperience, clearError } = experiencesSlice.actions;
export default experiencesSlice.reducer;
