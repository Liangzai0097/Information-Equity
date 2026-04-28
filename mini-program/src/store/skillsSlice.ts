import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SkillsState, Skill, PaginatedResponse } from '../utils/types';
import { skillsAPI } from '../api/skills';

const initialState: SkillsState = {
  categories: [],
  skills: [],
  selectedSkill: null,
  loading: false,
  error: null
};

export const fetchCategories = createAsyncThunk(
  'skills/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await skillsAPI.getCategories();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '获取分类失败');
    }
  }
);

export const fetchSkillsByCategory = createAsyncThunk(
  'skills/fetchSkillsByCategory',
  async (categoryId: string, { rejectWithValue }) => {
    try {
      const response = await skillsAPI.getByCategory(categoryId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '获取技能列表失败');
    }
  }
);

export const fetchSkillDetail = createAsyncThunk(
  'skills/fetchSkillDetail',
  async (skillId: string, { rejectWithValue }) => {
    try {
      const response = await skillsAPI.getDetail(skillId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '获取技能详情失败');
    }
  }
);

export const searchSkills = createAsyncThunk(
  'skills/searchSkills',
  async (query: string, { rejectWithValue }) => {
    try {
      const response = await skillsAPI.search(query);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || '搜索失败');
    }
  }
);

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    clearSelectedSkill: (state) => {
      state.selectedSkill = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchSkillsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSkillsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.skills = action.payload;
      })
      .addCase(fetchSkillsByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchSkillDetail.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSkillDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSkill = action.payload;
      })
      .addCase(fetchSkillDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(searchSkills.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchSkills.fulfilled, (state, action) => {
        state.loading = false;
        state.skills = action.payload;
      })
      .addCase(searchSkills.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { clearSelectedSkill, clearError } = skillsSlice.actions;
export default skillsSlice.reducer;
