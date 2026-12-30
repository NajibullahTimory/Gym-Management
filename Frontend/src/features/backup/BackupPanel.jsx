import { api } from "../../lib/api";
import { today } from "../../lib/format";
import { legacy } from "./legacy";
export default function BackupPanel({ setDb, run, say }) {
  function transfer(read) {
    run(async () => {
      let data;
      try {
        data = await read();
      } catch (error) {
        if (error instanceof SyntaxError)
          throw Error("فایل پشتیبان خوانده نشد. یک فایل JSON معتبر انتخاب کنید.");
        throw error;
      }
      if (!confirm("اطلاعات به دیتابیس خالی انتقال شود؟")) return;
      setDb(await api("import", data));
      say("اطلاعات منتقل شد.");
    });
  }
  function download() {
    run(async () => {
      const snapshot = await api("data");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot)], { type: "application/json" }));
      link.download = "gym-" + today() + "-" + Date.now() + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    });
  }
  return (
    <article className="space-y-4">
      <h2>پشتیبان‌گیری و انتقال</h2>
      <p>
        فایل شامل اطلاعات خصوصی باشگاه است. آن را در جای امن نگه دارید. برای بازیابی، دیتابیس باید خالی باشد.
      </p>
      <footer>
        <button onClick={download}>دانلود اطلاعات</button>
        <button className="soft" onClick={() => transfer(legacy)}>
          انتقال از مرورگر قبلی
        </button>
      </footer>
      <label>
        بازیابی فایل در دیتابیس خالی
        <input
          className="file:bg-teal-700 file:text-white file:rounded-lg file:px-3 file:py-1 file:me-3"
          type="file"
          accept=".json"
          onChange={(e) => {
            const f = e.target.files[0];
            if (f) transfer(async () => JSON.parse(await f.text()));
            e.target.value = "";
          }}
        />
      </label>
    </article>
  );
}
