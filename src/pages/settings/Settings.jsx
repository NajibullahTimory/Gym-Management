 import { useEffect, useState } from "react";
import { useTheme } from "@/centext/ThemeCentext";
import {
  MdDarkMode,
  MdLightMode,
  MdSave,
  MdRefresh,
  MdDelete,
  MdBusiness,
  MdNotifications,
  MdLanguage,
  MdCurrencyExchange,
} from "react-icons/md";

const SETTINGS_KEY = "gym_settings";

const defaultSettings = {
  gymName: "Hamidi Gym",
  phone: "",
  email: "",
  address: "",
  currency: "AFN",
  language: "English",
  membershipReminder: true,
  paymentNotification: true,
  attendanceNotification: true,
};

function Settings() {
  const { theme, setTheme } = useTheme();

  const [settings, setSettings] =
    useState(defaultSettings);

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedSettings =
      localStorage.getItem(SETTINGS_KEY);

    if (savedSettings) {
      setSettings({
        ...defaultSettings,
        ...JSON.parse(savedSettings),
      });
    }
  }, []);

  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setSettings((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));

    setSaved(false);
  }

  function handleThemeChange(value) {
    setTheme(value);
    setSaved(false);
  }

  function handleSave() {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(settings)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  }

  function handleReset() {
    const confirmed = window.confirm(
      "Are you sure you want to reset settings?"
    );

    if (!confirmed) {
      return;
    }

    setSettings(defaultSettings);

    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(defaultSettings)
    );

    setTheme("dark");
  }

  function handleClearData() {
    const confirmed = window.confirm(
      "This will delete all gym data. Are you sure?"
    );

    if (!confirmed) {
      return;
    }

    localStorage.clear();

    window.location.reload();
  }

  const isDark = theme === "dark";

  return (
    <div
      className={
        isDark
          ? "min-h-screen bg-[#0b1120] p-6 text-white transition-colors duration-300"
          : "min-h-screen bg-slate-100 p-6 text-slate-900 transition-colors duration-300"
      }
    >
      {/* Header */}

      <div className="mb-8">
        <h1
          className={
            isDark
              ? "text-3xl font-bold text-white"
              : "text-3xl font-bold text-slate-900"
          }
        >
          Settings
        </h1>

        <p
          className={
            isDark
              ? "mt-2 text-slate-400"
              : "mt-2 text-slate-500"
          }
        >
          Manage your gym system
        </p>
      </div>

      {/* Gym Information */}

      <div
        className={
          isDark
            ? "mb-6 rounded-3xl border border-slate-700/50 bg-slate-800/80 p-6 shadow-xl"
            : "mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg"
        }
      >
        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl bg-blue-500/10 p-3">
            <MdBusiness
              size={25}
              className="text-blue-500"
            />
          </div>

          <div>
            <h2
              className={
                isDark
                  ? "text-xl font-semibold text-white"
                  : "text-xl font-semibold text-slate-900"
              }
            >
              Gym Information
            </h2>

            <p
              className={
                isDark
                  ? "text-sm text-slate-400"
                  : "text-sm text-slate-500"
              }
            >
              Basic information about your gym
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Gym Name
            </label>
<input
              type="text"
              name="gymName"
              value={settings.gymName}
              onChange={handleChange}
              placeholder="Enter gym name"
              className={
                isDark
                  ? "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-blue-500"
                  : "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Phone
            </label>

            <input
              type="text"
              name="phone"
              value={settings.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              className={
                isDark
                  ? "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-blue-500"
                  : "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
              placeholder="Enter email"
              className={
                isDark
                  ? "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-blue-500"
                  : "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Address
            </label>

            <input
              type="text"
              name="address"
              value={settings.address}
              onChange={handleChange}
              placeholder="Enter gym address"
              className={
                isDark
                  ? "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-blue-500"
                  : "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
              }
            />
          </div>

        </div>
      </div>

      {/* System Settings */}

      <div
        className={
          isDark
            ? "mb-6 rounded-3xl border border-slate-700/50 bg-slate-800/80 p-6 shadow-xl"
            : "mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg"
        }
      >
        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl bg-purple-500/10 p-3">
            <MdCurrencyExchange
              size={25}
              className="text-purple-500"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              System Settings
            </h2>

            <p
              className={
                isDark
                  ? "text-sm text-slate-400"
                  : "text-sm text-slate-500"
              }
            >
              Configure your system preferences
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Currency
            </label>
 <select
              name="currency"
              value={settings.currency}
              onChange={handleChange}
              className={
                isDark
                  ? "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                  : "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              }
            >
              <option value="AFN">
                AFN - Afghani
              </option>

              <option value="USD">
                USD - Dollar
              </option>

              <option value="EUR">
                EUR - Euro
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Language
            </label>

            <select
              name="language"
              value={settings.language}
              onChange={handleChange}
              className={
                isDark
                  ? "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                  : "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
              }
            >
              <option value="English">
                English
              </option>

              <option value="Persian">
                Persian
              </option>
            </select>
          </div>

        </div>
      </div>

      {/* Appearance */}

      <div
        className={
          isDark
            ? "mb-6 rounded-3xl border border-slate-700/50 bg-slate-800/80 p-6 shadow-xl"
            : "mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg"
        }
      >
        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl bg-yellow-500/10 p-3">
            {isDark ? (
              <MdDarkMode
                size={25}
                className="text-yellow-400"
              />
            ) : (
              <MdLightMode
                size={25}
                className="text-yellow-500"
              />
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Appearance
            </h2>

            <p
              className={
                isDark
                  ? "text-sm text-slate-400"
                  : "text-sm text-slate-500"
              }
            >
              Choose how the application looks
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <button
            type="button"
            onClick={() =>
              handleThemeChange("dark")
            }
            className={
              isDark
                ? "rounded-2xl border-2 border-blue-500 bg-blue-500/10 p-5 text-left transition"
                : "rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left transition hover:border-blue-300"
            }
          >
            <div className="mb-3 flex items-center gap-3">

              <MdDarkMode
                size={26}
                className="text-blue-500"
              />

              <span className="font-semibold">
                Dark Mode
              </span>

            </div>

            <p
              className={
                isDark
                  ? "text-sm text-slate-400"
                  : "text-sm text-slate-500"
              }
            >
              Comfortable dark interface
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              handleThemeChange("light")
 }
            className={
              !isDark
                ? "rounded-2xl border-2 border-blue-500 bg-blue-500/10 p-5 text-left transition"
                : "rounded-2xl border border-slate-700 bg-slate-900 p-5 text-left transition hover:border-blue-500"
            }
          >
            <div className="mb-3 flex items-center gap-3">

              <MdLightMode
                size={26}
                className="text-yellow-500"
              />

              <span className="font-semibold">
                Light Mode
              </span>

            </div>

            <p
              className={
                isDark
                  ? "text-sm text-slate-400"
                  : "text-sm text-slate-500"
              }
            >
              Clean and bright interface
            </p>
          </button>

        </div>
      </div>

      {/* Notifications */}

      <div
        className={
          isDark
            ? "mb-6 rounded-3xl border border-slate-700/50 bg-slate-800/80 p-6 shadow-xl"
            : "mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg"
        }
      >
        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl bg-green-500/10 p-3">
            <MdNotifications
              size={25}
              className="text-green-500"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Notifications
            </h2>

            <p
              className={
                isDark
                  ? "text-sm text-slate-400"
                  : "text-sm text-slate-500"
              }
            >
              Control system notifications
            </p>
          </div>

        </div>

        <div className="space-y-3">

          <label
            className={
              isDark
                ? "flex cursor-pointer items-center justify-between rounded-2xl bg-slate-900 p-4"
                : "flex cursor-pointer items-center justify-between rounded-2xl bg-slate-50 p-4"
            }
          >
            <div>
              <p className="font-medium">
                Membership Reminder
              </p>

              <p
                className={
                  isDark
                    ? "mt-1 text-sm text-slate-400"
                    : "mt-1 text-sm text-slate-500"
                }
              >
                Remind about expiring memberships
              </p>
            </div>

            <input
              type="checkbox"
              name="membershipReminder"
              checked={
                settings.membershipReminder
              }
              onChange={handleChange}
              className="h-5 w-5 accent-blue-600"
            />
          </label>

          <label
            className={
              isDark
                ? "flex cursor-pointer items-center justify-between rounded-2xl bg-slate-900 p-4"
                : "flex cursor-pointer items-center justify-between rounded-2xl bg-slate-50 p-4"
            }
          >
            <div>
              <p className="font-medium">
                Payment Notification
              </p>

              <p
                className={
                  isDark
                    ? "mt-1 text-sm text-slate-400"
                    : "mt-1 text-sm text-slate-500"
                }
              >
                Show payment notifications
              </p>
            </div>

            <input
              type="checkbox"
              name="paymentNotification"
              checked={
                settings.paymentNotification
              }
              onChange={handleChange}
              className="h-5 w-5 accent-blue-600"
            />
          </label>
 <label
            className={
              isDark
                ? "flex cursor-pointer items-center justify-between rounded-2xl bg-slate-900 p-4"
                : "flex cursor-pointer items-center justify-between rounded-2xl bg-slate-50 p-4"
            }
          >
            <div>
              <p className="font-medium">
                Attendance Notification
              </p>

              <p
                className={
                  isDark
                    ? "mt-1 text-sm text-slate-400"
                    : "mt-1 text-sm text-slate-500"
                }
              >
                Show attendance notifications
              </p>
            </div>

            <input
              type="checkbox"
              name="attendanceNotification"
              checked={
                settings.attendanceNotification
              }
              onChange={handleChange}
              className="h-5 w-5 accent-blue-600"
            />
          </label>

        </div>
      </div>

      {/* Data Management */}

      <div
        className={
          isDark
            ? "mb-6 rounded-3xl border border-red-500/20 bg-slate-800/80 p-6 shadow-xl"
            : "mb-6 rounded-3xl border border-red-200 bg-white p-6 shadow-lg"
        }
      >
        <h2 className="mb-2 text-xl font-semibold">
          Data Management
        </h2>

        <p
          className={
            isDark
              ? "mb-5 text-sm text-slate-400"
              : "mb-5 text-sm text-slate-500"
          }
        >
          Reset settings or remove all local data
        </p>

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 rounded-xl bg-slate-600 px-5 py-3 font-semibold text-white transition hover:bg-slate-500"
          >
            <MdRefresh size={20} />
            Reset Settings
          </button>

          <button
            type="button"
            onClick={handleClearData}
            className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-500"
          >
            <MdDelete size={20} />
            Clear All Data
          </button>

        </div>
      </div>

      {/* Save */}

      <div className="flex items-center justify-end gap-4 pb-6">

        {saved && (
          <span className="text-sm font-medium text-green-500">
            Settings saved successfully!
          </span>
        )}

        <button
          type="button"
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
        >
          <MdSave size={21} />
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default Settings;