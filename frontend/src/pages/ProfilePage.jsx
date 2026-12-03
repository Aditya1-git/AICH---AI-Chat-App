import { useState } from "react";
import { CalendarDays, Camera, Mail, User } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import Avatar from "../components/Avatar";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const joinedDate = authUser?.createdAt
    ? new Date(authUser.createdAt).toLocaleDateString()
    : "-";

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-neutral-50 dark:bg-black px-4 py-10">
      <div className="max-w-md mx-auto bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-black dark:text-white">Profile</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Your account details
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative">
            <Avatar
              src={selectedImg || authUser?.profilePic}
              name={authUser?.fullName}
              size="lg"
            />
            <label
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 bg-black text-white dark:bg-white dark:text-black p-1.5 rounded-full border-2 border-white dark:border-black cursor-pointer hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              <Camera className="size-4" />
              <input
                type="file"
                id="avatar-upload"
                className="hidden"
                accept="image/*"
                disabled={isUpdatingProfile}
                onChange={handleImageUpload}
              />
            </label>
          </div>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-3">
            {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update photo"}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              <User className="size-4" />
              Full name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 text-sm border border-neutral-200 dark:border-neutral-800 rounded-md bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
              value={authUser?.fullName || ""}
              readOnly
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              <Mail className="size-4" />
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 text-sm border border-neutral-200 dark:border-neutral-800 rounded-md bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
              value={authUser?.email || ""}
              readOnly
            />
          </div>
        </div>

        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 flex items-center justify-between text-sm">
          <span className="flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
            <CalendarDays className="size-4" />
            Member since
          </span>
          <span className="font-medium text-black dark:text-white">{joinedDate}</span>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
