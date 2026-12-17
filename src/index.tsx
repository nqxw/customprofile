// SPDX-License-Identifier: GPL-3.0-or-later
import { Stack, TableRow, TableRowGroup, TableSwitchRow } from "@metro/common/components";
import { ScrollView, Text as NativeText } from "react-native";
import { Component, useState } from "react";

import plugin from "./plugins/customProfile";
import { shareMyProfile } from "./plugins/customProfile/publish";
import { accountData, currentSharable, myId, saveAccount } from "./plugins/customProfile/store";

// Shown at the top of the settings, so it's plain which file the phone is running
const BUILD = "build 2026-12-17 a";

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
    const [, redraw] = useState(0);
    const [problem, setProblem] = useState("");
    // Read from what's saved every time, so a change made in the editor shows here when you come back
    let appTag = false;
    try { appTag = !!accountData(myId() ?? "").appTag; } catch { /* nobody is signed in yet */ }
    const toggleAppTag = (value: boolean) => {
        const id = myId();
        if (!id) return setProblem("No account is signed in yet. Open Discord's chat once and try again.");
        try {
            setProblem("");
            saveAccount(id, { ...accountData(id), appTag: value });
            redraw(n => n + 1);
            const mine = currentSharable();
            if (mine?.id === id) shareMyProfile(id, mine.data).catch((e: unknown) => vendetta.logger.error("CustomProfile+ couldn't share the profile", e));
        } catch (e: any) {
            setProblem(String(e?.message ?? e));
        }
    };
    return <ScrollView contentContainerStyle={{ padding: 16 }}><Stack spacing={16}>
        <TableRowGroup title={`Tags (${BUILD})`}>
            <TableSwitchRow label="Show APP tag" subLabel="An APP tag next to your name in the chat and on your profile. People using this plugin see it too" value={appTag} onValueChange={toggleAppTag} />
            {problem ? <TableRow label={problem} /> : null}
        </TableRowGroup>
        <TableRowGroup title="CustomProfile+">
            <TableSwitchRow label="Show other people's shared profiles" value={!!store.showOthers} onValueChange={(v: boolean) => store.showOthers = v} />
        </TableRowGroup>
        <TableRowGroup title="Chat bar button">
            {[["Hidden", "none"], ["Left of the message box", "left"], ["Right of the message box", "right"]].map(([label, value]) =>
                <TableRow key={value} label={label} trailing={store.button === value ? <NativeText style={{ color: "#23a55a", fontSize: 18, fontWeight: "700" }}>✓</NativeText> : undefined} onPress={() => store.button = value} />)}
        </TableRowGroup>
        <Open store={store} />
    </Stack></ScrollView>;
}

/** If the settings ever fail to draw, this says what and where instead of leaving the app's own error page */
class Guard extends (Component as any) {
    state = { error: null as any };
    static getDerivedStateFromError(error: any) { return { error }; }
    render() {
        const { error } = (this as any).state;
        if (!error) return (this as any).props.children;
        const text = `${error?.name ?? "Error"}: ${error?.message ?? error}\n\n${String(error?.stack ?? "").split("\n").slice(0, 12).join("\n")}`;
        return <ScrollView contentContainerStyle={{ padding: 16 }}>
            <NativeText style={{ color: "#f2f3f5", fontSize: 18, fontWeight: "700", marginBottom: 8 }}>{`CustomProfile+'s settings hit a problem (${BUILD})`}</NativeText>
            <NativeText selectable={true} style={{ color: "#dbdee1", fontSize: 12 }}>{text}</NativeText>
            <NativeText onPress={() => (this as any).setState({ error: null })} style={{ color: "#5865f2", fontSize: 16, marginTop: 16 }}>Open the settings again</NativeText>
        </ScrollView>;
    }
}

const SettingsScreen = () => {
    const View: any = Guard;
    return <View><Settings /></View>;
};

export default {
    onLoad() {
        Promise.resolve(plugin.start({ store, logger: vendetta.logger, cleanup: (...fns: any[]) => void cleanups.push(...fns.filter(f => typeof f === "function")) } as any))
            .catch(e => { vendetta.logger.error("CustomProfile+ didn't start", e); stop(); });
    },
    onUnload() {
        plugin.stop?.({ store } as any);
        stop();
    },
    settings: SettingsScreen,
};
