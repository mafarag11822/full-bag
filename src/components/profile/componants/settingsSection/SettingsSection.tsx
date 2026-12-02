import { LockKeyhole, Save, UserRound } from "lucide-react";
import PasswordField from "./componants/PasswordField";

export default function SettingsSection() {
  const passwordInputs = [
    {
      id: "current-password",
      label: "Current Password",
      placeholder: "Enter your current password",
    },
    {
      id: "new-password",
      label: "New Password",
      placeholder: "Enter your new password",
    },
    {
      id: "confirm-password",
      label: "Confirm New Password",
      placeholder: "Confirm your new password",
    },
  ];
  return (
    <section aria-labelledby="settings-title" className="min-w-0 flex-1">
      <div className="mb-6">
        <h2
          id="settings-title"
          className="text-xl font-semibold tracking-tight text-[#192321]"
        >
          Account Settings
        </h2>
        <p className="mt-1 text-sm text-[#74796f]">
          Update your profile information and change your password
        </p>
      </div>

      <div className="mb-6 overflow-hidden rounded-3xl border border-[#e2e5dc] bg-white shadow-sm">
        <div className="border-b border-[#edf0e9] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-[#edf2e5] text-[#526545]">
              <UserRound size={24} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-[#192321]">
                Profile Information
              </h3>
              <p className="text-sm text-[#74796f]">
                Update your personal details
              </p>
            </div>
          </div>

          <form
            className="space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label
                htmlFor="profile-name"
                className="mb-2 block text-sm font-medium text-[#39463c]"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                name="name"
                placeholder="Enter your name"
                defaultValue=""
                required
                className="w-full rounded-xl border border-[#dfe4d9] px-4 py-3 text-sm text-[#192321] outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:ring-2 focus:ring-[#91aa75]/20"
              />
            </div>
            <div>
              <label
                htmlFor="profile-email"
                className="mb-2 block text-sm font-medium text-[#39463c]"
              >
                Email Address
              </label>
              <input
                id="profile-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-[#dfe4d9] px-4 py-3 text-sm text-[#192321] outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:ring-2 focus:ring-[#91aa75]/20"
              />
            </div>
            <div>
              <label
                htmlFor="profile-phone"
                className="mb-2 block text-sm font-medium text-[#39463c]"
              >
                Phone Number
              </label>
              <input
                id="profile-phone"
                name="phone"
                type="tel"
                placeholder="01xxxxxxxxx"
                required
                className="w-full rounded-xl border border-[#dfe4d9] px-4 py-3 text-sm text-[#192321] outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:ring-2 focus:ring-[#91aa75]/20"
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#326e4f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#28593f]"
              >
                <Save size={16} aria-hidden="true" /> Save Changes
              </button>
            </div>
          </form>
        </div>

        <div className="bg-[#f6f8f2] p-6 sm:p-8">
          <h3 className="mb-4 font-semibold text-[#192321]">
            Account Information
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#74796f]">User ID</span>
              <span className="font-mono text-[#596154]">—</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#74796f]">Role</span>
              <span className="rounded-lg bg-[#e4ecd9] px-3 py-1 font-medium capitalize text-[#526545]">
                user
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#e2e5dc] bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-[#f4efe1] text-[#9a7b37]">
              <LockKeyhole size={23} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-[#192321]">Change Password</h3>
              <p className="text-sm text-[#74796f]">
                Update your account password
              </p>
            </div>
          </div>

          <form
            className="space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            {passwordInputs.map(({ id, label, placeholder }) => (
              <PasswordField key={id} id={id} label={label} placeholder={placeholder} />
            ))}
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#405637] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#30432a]"
              >
                <LockKeyhole size={16} aria-hidden="true" /> Change Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
