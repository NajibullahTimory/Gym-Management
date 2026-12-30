export function recordController(store) {
  const list = async (req, res) => res.json(await store.list(req.query.view === "compact"));
  async function photo(req, res) {
    const image = await store.photo(req.params.id);
    if (!image) return res.sendStatus(404);
    res.type("image/webp").send(Buffer.from(image.split(",")[1], "base64"));
  }
  function update(remove) {
    return async (req, res) => {
      const { kind, row } = req.body;
      if (req.body.partial === true) return res.json(await store.save(kind, row, remove, true));
      await store.save(kind, row, remove);
      return list(req, res);
    };
  }
  async function restore(req, res) {
    await store.importAll(req.body);
    return list(req, res);
  }
  return { list, photo, save: update(false), remove: update(true), restore };
}
