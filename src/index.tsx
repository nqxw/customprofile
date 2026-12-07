// SPDX-License-Identifier: GPL-3.0-or-later
import { TableRow, TableRowGroup, TableSwitchRow, Text } from "@metro/common/components";

import plugin from "./plugins/customProfile";

const cleanups: Array<() => unknown> = [];
const store = vendetta.plugin.storage as any;
for (const [key, def] of Object.entries(plugin.settings!)) store[key] ??= (def as any).default;
(plugin as any).store = store;

const stop = () => cleanups.splice(0).reverse().forEach(fn => {
    try { fn(); } catch (e) { vendetta.logger.error("cleanup failed", e); }
});

function Settings() {
    vendetta.storage.useProxy(store);
    const Open = plugin.SettingsComponent as any;
    return <>
        <TableRowGroup title="CustomProfile">
            <TableSwitchRow label="Show other people's shared profiles" value={store.showOthers} onValueChange={(v: boolean) => store.showOthers = v} />
        </TableRowGroup>
        <TableRowGroup title="Chat bar button">
            {[["Hidden", "none"], ["Left of the message box", "left"], ["Right of the message box", "right"]].map(([label, value]) =>
                <TableRow key={value} label={label} trailing={store.button === value ? <Text variant="text-md/bold">✓</Text> : undefined} onPress={() => store.button = value} />)}
        </TableRowGroup>
        <Open store={store} />
    </>;
}

export default {
    onLoad() {
        Promise.resolve(plugin.start({ store, logger: vendetta.logger, cleanup: (...fns: any[]) => void cleanups.push(...fns.filter(f => typeof f === "function")) } as any))
            .catch(e => { vendetta.logger.error("CustomProfile didn't start", e); stop(); });
    },
    onUnload() {
        plugin.stop?.({ store } as any);
        stop();
    },
    settings: Settings,
};
