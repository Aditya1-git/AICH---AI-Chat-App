import { useRef, useState, useEffect } from "react";
import { Image, Send, X } from "lucide-react";
import toast from "react-hot-toast";
import { useChatStore } from "../store/useChatStore";
import { useAiStore } from "../store/useAiStore";

const MessageInput = () => {
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const { sendMessage, selectedUser } = useChatStore();
  const { messages, sendAiMessage, setAiOpen, draftText, setDraftText } = useAiStore();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.key === "ArrowLeft") {
        e.preventDefault();
        if (messages && messages.length > 0) {
          const last = messages[messages.length - 1];
          setDraftText(last?.content ?? last?.text ?? "");
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [messages, setDraftText]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!draftText.trim() && !imagePreview) return;

    try {
      const delimiter = "/-";
      const idx = draftText.indexOf(delimiter);

      if (idx !== -1) {
        if (!selectedUser?._id) {
          toast.error("No user selected for AI");
          return;
        }
        setAiOpen(true);
        const promptBeforeDash = draftText.slice(0, idx).trim();
        const promptAfterDash = draftText.slice(idx + delimiter.length).trim();
        const prompt = promptBeforeDash
          ? `Text: "${promptBeforeDash}". Instruction: ${promptAfterDash}`
          : promptAfterDash;

        setDraftText("");
        await sendAiMessage(selectedUser._id, prompt);
      } else {
        await sendMessage({
          text: draftText.trim(),
          image: imagePreview,
        });
        setDraftText("");
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black shrink-0">
      {imagePreview && (
        <div className="mb-3 flex items-center gap-2">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="size-16 object-cover rounded-md border border-neutral-300 dark:border-neutral-700"
            />
            <button
              onClick={removeImage}
              type="button"
              className="absolute -top-1.5 -right-1.5 size-5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center cursor-pointer"
            >
              <X className="size-3" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <textarea
          rows={1}
          className="flex-1 px-3 py-2 text-sm bg-white dark:bg-black text-black dark:text-white border border-neutral-300 dark:border-neutral-700 rounded-md resize-none focus:outline-none focus:border-black dark:focus:border-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
          placeholder="Message... (or text /- instruction for AI)"
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage(e);
            }
          }}
        />

        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleImageChange}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`p-2 rounded-md border hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer ${
            imagePreview
              ? "text-black border-black dark:text-white dark:border-white"
              : "text-neutral-500 border-neutral-300 dark:text-neutral-400 dark:border-neutral-700"
          }`}
          title="Attach image"
        >
          <Image className="size-4" />
        </button>

        <button
          type="submit"
          disabled={!draftText.trim() && !imagePreview}
          className="p-2 rounded-md bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 disabled:opacity-40 transition-colors cursor-pointer"
          title="Send"
        >
          <Send className="size-4" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
