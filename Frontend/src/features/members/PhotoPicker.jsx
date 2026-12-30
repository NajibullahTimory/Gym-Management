import { Camera, UserRound } from "lucide-react";
export function Avatar({ photo }) {
  return photo ? (
    <img loading="lazy" src={photo} alt="عکس عضو" className="size-12 rounded-full object-cover shrink-0" />
  ) : (
    <span className="grid place-items-center size-12 rounded-full bg-teal-500/10 text-teal-600 shrink-0">
      <UserRound />
    </span>
  );
}
async function compress(file) {
  if (file.size > 15 * 1024 * 1024) throw Error();
  const img = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 192;
    const size = Math.min(img.width, img.height);
    canvas
      .getContext("2d")
      .drawImage(img, (img.width - size) / 2, (img.height - size) / 2, size, size, 0, 0, 192, 192);
    for (const quality of [0.8, 0.6, 0.4, 0.25]) {
      const url = canvas.toDataURL("image/webp", quality);
      if (url.startsWith("data:image/webp;") && url.length <= 32768) return url;
    }
    throw Error();
  } finally {
    img.close();
  }
}
export default function PhotoPicker({ photo, setPhoto, loading, setLoading, setWarning }) {
  async function select(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setLoading(true);
    setWarning("");
    try {
      setPhoto(await compress(file));
    } catch {
      setWarning("عکس خوانده نشد. یک عکس JPG، PNG یا WebP تا ۱۵ مگابایت انتخاب کنید.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex items-center gap-3 my-3 flex-wrap">
      <Avatar photo={photo} />
      <label className="cursor-pointer rounded-xl border border-line px-3 py-2 focus-within:ring-2">
        <Camera size={17} className="inline ml-2" />
        {loading ? "در حال آماده‌سازی…" : photo ? "تغییر عکس" : "افزودن عکس"}
        <input
          className="sr-only"
          type="file"
          disabled={loading}
          accept="image/jpeg,image/png,image/webp"
          onChange={select}
        />
      </label>
      {photo && (
        <button className="soft red" disabled={loading} type="button" onClick={() => setPhoto(null)}>
          حذف عکس
        </button>
      )}
    </div>
  );
}
