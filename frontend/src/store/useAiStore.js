import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useAiStore = create((set) => ({
  messages: [],
  isLoading: false,
  isAiopen: typeof window !== "undefined" ? window.innerWidth >= 768 : true,
  draftText: "",
  aiWidth: 360,

  setDraftText: (value) => set({ draftText: value }),

  setAiOpen: (value) => set({ isAiopen: value }),

  setAiWidth: (width) => set({ aiWidth: width }),

  getAiMessages: async (id) => {
    try {
      set({ isLoading: true, messages: [] });
      const res = await axiosInstance.get(`/ai/${id}`);
      set({ messages: res.data });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load AI messages");
    } finally {
      set({ isLoading: false });
    }
  },

  sendAiMessage: async (id, content) => {
    const clientUserMessage = {
      _id: `user-${Date.now()}`,
      role: "user",
      content,
    };

    try {
      set((state) => ({
        isLoading: true,
        messages: [...state.messages, clientUserMessage],
      }));

      const res = await axiosInstance.post(`/ai/${id}`, { content });

      set((state) => ({
        messages: [...state.messages, res.data],
      }));

      return res.data;
    } catch (err) {
      set((state) => ({
        messages: state.messages.filter((m) => m._id !== clientUserMessage._id),
      }));
      toast.error(err?.response?.data?.message || "Failed to get AI response");
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },
}));
