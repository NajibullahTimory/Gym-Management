export function localOnly(req, res, next) {
  res.set({ "Cache-Control": "no-store", "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff" });
  const allowed = ["127.0.0.1", "localhost"].map((host) => host + ":" + req.socket.localPort);
  if (!allowed.includes(req.headers.host)) return res.sendStatus(403);
  if (
    !["GET", "HEAD"].includes(req.method) &&
    (req.method !== "POST" ||
      req.headers.origin !== "http://" + req.headers.host ||
      !req.is("application/json"))
  )
    return res.sendStatus(403);
  next();
}
export function errors(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.status === 413) return res.status(413).json({ error: "فایل بیش از حد بزرگ است." });
  if (error.code === "23503")
    return res.status(409).json({ error: "عضو یا بسته در دسترس نیست یا هنوز استفاده می‌شود." });
  if (error.code === "23505")
    return res.status(409).json({
      error: error.table === "attendance" ? "حاضری این روز قبلاً ثبت شده است." : "اطلاعات قبلاً ثبت شده است.",
    });
  res.status(400).json({
    error: /^[\u0600-\u06ff]/.test(error.message)
      ? error.message
      : "درخواست انجام نشد. اطلاعات را بررسی کنید.",
  });
}
