// src/redux/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUsers, createUser, updateUser, deleteUser } from "../api/userApi";

// --- Async Thunks ---

export const getUsers = createAsyncThunk(
  "users/fetch",
  async (page = 1, { rejectWithValue }) => {
    try {
      const res = await fetchUsers(page);
      return res.data;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const addUser = createAsyncThunk(
  "users/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await createUser(data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const editUser = createAsyncThunk(
  "users/edit",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      await updateUser(id, data);
      // reqres doesn’t return updated object → return merged
      return { ...data, id };
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const removeUser = createAsyncThunk(
  "users/remove",
  async (id, { rejectWithValue }) => {
    try {
      await deleteUser(id);
      return id;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

// --- Slice ---

const userSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    loading: false,
    error: null,
    totalPages: 1,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- Get Users ---
      .addCase(getUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.totalPages = action.payload.total_pages;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Add User (Optimistic Update) ---
      .addCase(addUser.pending, (state) => {
        state.error = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(addUser.rejected, (state, action) => {
        state.error = action.payload;
      })

      // --- Edit User (Optimistic Update) ---
      .addCase(editUser.fulfilled, (state, action) => {
        const idx = state.list.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
      })
      .addCase(editUser.rejected, (state, action) => {
        state.error = action.payload;
      })

      // --- Remove User (Optimistic Update) ---
      .addCase(removeUser.pending, (state, action) => {
        // optimistically remove user
        state.list = state.list.filter((u) => u.id !== action.meta.arg);
      })
      .addCase(removeUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;
