// SPDX-License-Identifier: GPL-3.0-or-later
import { Stack, TableRow, TableRowGroup, TableSwitchRow } from "@metro/common/components";
import { ScrollView, Text as NativeText } from "react-native";
import { useState } from "react";

import plugin from "./plugins/customProfile";
import { shareMyProfile } from "./plugins/customProfile/publish";
import { accountData, currentSharable, myId, saveAccount } from "./plugins/customProfile/store";

// Shown at the top of the settings, so it's plain which file the phone is running
const BUILD = "build 2026-12-15 c";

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
    const [appTag, setAppTag] = useState(() => !!accountData(myId() ?? "").appTag);
    const [problem, setProblem] = useState("");
    const toggleAppTag = (value: boolean) => {
        const id = myId();
        if (!id) return setProblem("No account is signed in yet. Open Discord's chat once and try again.");
        try {
            setProblem("");
            setAppTag(value);
            saveAccount(id, { ...accountData(id), appTag: value });
            const mine = currentSharable();
            if (mine?.id === id) shareMyProfile(id, mine.data).catch((e: unknown) => vendetta.logger.error("CustomProfile couldn't share the profile", e));
        } catch (e: any) {
            setAppTag(!value);
            setProblem(String(e?.message ?? e));
        }
    };
    return <ScrollView contentContainerStyle={{ padding: 16 }}><Stack spacing={16}>
        <TableRowGroup title={`Tags (${BUILD})`}>
            <TableSwitchRow label="Show APP tag" subLabel="An APP tag next to your name in the chat and on your profile. People using this plugin see it too" value={appTag} onValueChange={toggleAppTag} />
            {problem ? <TableRow label={problem} /> : null}
        </TableRowGroup>
        <TableRowGroup title="CustomProfile">
            <TableSwitchRow label="Show other people's shared profiles" value={store.showOthers} onValueChange={(v: boolean) => store.showOthers = v} />
        </TableRowGroup>
        <TableRowGroup title="Chat bar button">
            {[["Hidden", "none"], ["Left of the message box", "left"], ["Right of the message box", "right"]].map(([label, value]) =>
                <TableRow key={value} label={label} trailing={store.button === value ? <NativeText style={{ color: "#23a55a", fontSize: 18, fontWeight: "700" }}>✓</NativeText> : undefined} onPress={() => store.button = value} />)}
        </TableRowGroup>
        <Open store={store} />
    </Stack></ScrollView>;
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
