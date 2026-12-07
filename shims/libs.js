// Sycord's internals, reached through the objects it gives plugins. Each import below resolves to this file.
const b = window.bunny;
export const { findByProps, findByName, findByStoreName, findByFilePath } = b.metro;
export const { FluxUtils, FluxDispatcher, NavigationNative, invites, clipboard, messageUtil, constants } = b.metro.common;
export const { Button, Stack, TableRow, TableRowGroup, TableSwitchRow, Text, TextInput, ActionSheet, ActionSheetRow, AlertActionButton, AlertModal, BottomSheetTitleHeader, useSafeAreaInsets } = b.metro.common.components;
export const { findAssetId } = b.api.assets;
export const { before, after, instead } = b.api.patcher;
export const { intercept } = b.api.flux;
export const { registerCommand } = b.api.commands;
export function getNativeModule(...names) {
    for (const name of names) {
        const module = globalThis.__turboModuleProxy?.(name) ?? window.nativeModuleProxy?.[name];
        if (module) return module;
    }
}
export const { showToast } = b.ui.toasts;
export const { openAlert, dismissAlert } = b.ui.alerts;
export const { showSheet, hideSheet } = b.ui.sheets;
export const { createStyles, TextStyleSheet } = b.ui.styles;
export const { findInReactTree } = b.utils;
export const showConfirmationAlert = options => vendetta.ui.alerts.showConfirmationAlert(options);
export const { createMMKVBackend, createStorage, wrapSync } = vendetta.storage;
export const awaitStorage = (...stores) => Promise.all(stores.map(s => vendetta.storage.awaitSyncWrapper(s)));
export const semanticColorOf = (...names) => names.map(n => vendetta.ui.semanticColors?.[n]).find(Boolean);
export const t = (text, vars) => String(text).replace(/\{(\w+)\}/g, (m, k) => vars?.[k] ?? m);
export const tx = text => text;
export const Strings = {};
export const addSectionRow = () => () => { };
export const ApplicationCommandOptionType = {};
