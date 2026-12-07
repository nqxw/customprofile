export const definePlugin = def => def;
export function onSettingChange(store, cb) {
    const emitter = store[Symbol.for("vendetta.storage.emitter")];
    if (!emitter) return () => { };
    const listener = (_, data) => cb(data.path[0]);
    emitter.on("SET", listener);
    return () => emitter.off("SET", listener);
}
