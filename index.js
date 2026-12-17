(()=>{function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _object_without_properties(source, excluded) {
    if (source == null) return {};
    var target = _object_without_properties_loose(source, excluded);
    var key, i;
    if (Object.getOwnPropertySymbols) {
        var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
        for(i = 0; i < sourceSymbolKeys.length; i++){
            key = sourceSymbolKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
    }
    return target;
}
function _object_without_properties_loose(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;
    for(i = 0; i < sourceKeys.length; i++){
        key = sourceKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        target[key] = source[key];
    }
    return target;
}
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}
var customProfile = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
            enumerable: true,
            configurable: true,
            writable: true,
            value
        }) : obj[key] = value;
    var __esm = (fn, res)=>function __init() {
            return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
        };
    var __export = (target, all)=>{
        for(var name in all)__defProp(target, name, {
            get: all[name],
            enumerable: true
        });
    };
    var __copyProps = (to, from, except, desc)=>{
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop = function(key) {
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: ()=>from[key],
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for (var key of __getOwnPropNames(from))_loop(key);
        }
        return to;
    };
    var __toCommonJS = (mod)=>__copyProps(__defProp({}, "__esModule", {
            value: true
        }), mod);
    var __publicField = (obj, key, value)=>__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    // shims/libs.js
    function getNativeModule() {
        for(var _len = arguments.length, names = new Array(_len), _key = 0; _key < _len; _key++){
            names[_key] = arguments[_key];
        }
        for (var name of names){
            var _globalThis___turboModuleProxy, _globalThis, _window_nativeModuleProxy;
            var _globalThis___turboModuleProxy1;
            var module = (_globalThis___turboModuleProxy1 = (_globalThis___turboModuleProxy = (_globalThis = globalThis).__turboModuleProxy) === null || _globalThis___turboModuleProxy === void 0 ? void 0 : _globalThis___turboModuleProxy.call(_globalThis, name)) !== null && _globalThis___turboModuleProxy1 !== void 0 ? _globalThis___turboModuleProxy1 : (_window_nativeModuleProxy = window.nativeModuleProxy) === null || _window_nativeModuleProxy === void 0 ? void 0 : _window_nativeModuleProxy[name];
            if (module) return module;
        }
    }
    var b, findByProps, findByName, findByStoreName, findByFilePath, FluxUtils, FluxDispatcher, NavigationNative, invites, clipboard, messageUtil, constants, Button, Stack, TableRow, TableRowGroup, TableSwitchRow, Text, TextInput, ActionSheet, ActionSheetRow, AlertActionButton, AlertModal, BottomSheetTitleHeader, useSafeAreaInsets, findAssetId, before, after, instead, intercept, registerCommand, showToast, openAlert, dismissAlert, showSheet, hideSheet, createStyles, TextStyleSheet, findInReactTree, showConfirmationAlert, createMMKVBackend, createStorage, wrapSync, awaitStorage, semanticColorOf, t, tx, ApplicationCommandOptionType;
    var init_libs = __esm({
        "shims/libs.js" () {
            b = window.bunny;
            ({ findByProps, findByName, findByStoreName, findByFilePath } = b.metro);
            ({ FluxUtils, FluxDispatcher, NavigationNative, invites, clipboard, messageUtil, constants } = b.metro.common);
            ({ Button, Stack, TableRow, TableRowGroup, TableSwitchRow, Text, TextInput, ActionSheet, ActionSheetRow, AlertActionButton, AlertModal, BottomSheetTitleHeader, useSafeAreaInsets } = b.metro.common.components);
            ({ findAssetId } = b.api.assets);
            ({ before, after, instead } = b.api.patcher);
            ({ intercept } = b.api.flux);
            ({ registerCommand } = b.api.commands);
            ({ showToast } = b.ui.toasts);
            ({ openAlert, dismissAlert } = b.ui.alerts);
            ({ showSheet, hideSheet } = b.ui.sheets);
            ({ createStyles, TextStyleSheet } = b.ui.styles);
            ({ findInReactTree } = b.utils);
            showConfirmationAlert = (options2)=>vendetta.ui.alerts.showConfirmationAlert(options2);
            ({ createMMKVBackend, createStorage, wrapSync } = vendetta.storage);
            awaitStorage = function() {
                for(var _len = arguments.length, stores = new Array(_len), _key = 0; _key < _len; _key++){
                    stores[_key] = arguments[_key];
                }
                return Promise.all(stores.map((s)=>vendetta.storage.awaitSyncWrapper(s)));
            };
            semanticColorOf = function() {
                for(var _len = arguments.length, names = new Array(_len), _key = 0; _key < _len; _key++){
                    names[_key] = arguments[_key];
                }
                return names.map((n)=>{
                    var _vendetta_ui_semanticColors;
                    return (_vendetta_ui_semanticColors = vendetta.ui.semanticColors) === null || _vendetta_ui_semanticColors === void 0 ? void 0 : _vendetta_ui_semanticColors[n];
                }).find(Boolean);
            };
            t = (text2, vars)=>String(text2).replace(/\{(\w+)\}/g, (m, k)=>{
                    var _vars_k;
                    return (_vars_k = vars === null || vars === void 0 ? void 0 : vars[k]) !== null && _vars_k !== void 0 ? _vars_k : m;
                });
            tx = (text2)=>text2;
            ApplicationCommandOptionType = {};
        }
    });
    // shims/react-native.js
    var ActivityIndicator, FlatList, Image, Linking, NativeModules, PixelRatio, Pressable, ScrollView, Share, Text2, View, processColor, useWindowDimensions;
    var init_react_native = __esm({
        "shims/react-native.js" () {
            ({ ActivityIndicator, FlatList, Image, Linking, NativeModules, PixelRatio, Pressable, ScrollView, Share, Text: Text2, View, processColor, useWindowDimensions } = window.bunny.metro.common.ReactNative);
        }
    });
    // shims/react.js
    var Component, memo, startTransition, useCallback, useEffect, useMemo, useState;
    var init_react = __esm({
        "shims/react.js" () {
            ({ Component, memo, startTransition, useCallback, useEffect, useMemo, useState } = window.bunny.metro.common.React);
        }
    });
    // shims/jsx.js
    var jsx, jsxs, Fragment;
    var init_jsx = __esm({
        "shims/jsx.js" () {
            jsx = function() {
                for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                    args[_key] = arguments[_key];
                }
                return window.bunny._jsx.jsx(...args);
            };
            jsxs = function() {
                for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                    args[_key] = arguments[_key];
                }
                return window.bunny._jsx.jsxs(...args);
            };
            Fragment = window.bunny._jsx.Fragment;
        }
    });
    // src/plugins/common.tsx
    function getStore(name) {
        if (!storeCache.has(name)) {
            var store2 = findByStoreName(name);
            if (!store2) return void 0;
            storeCache.set(name, store2);
        }
        return storeCache.get(name);
    }
    function subscribe(type, cb) {
        var listener = (payload)=>{
            try {
                cb(payload);
            } catch (e) {
                console.error("[Sycord] ".concat(type, " listener failed"), e);
            }
        };
        FluxDispatcher.subscribe(type, listener);
        return ()=>FluxDispatcher.unsubscribe(type, listener);
    }
    function dispatchSoon(action) {
        setTimeout(()=>{
            try {
                FluxDispatcher.dispatch(action);
            } catch (e) {
                console.error("[Sycord] dispatching ".concat(action.type, " failed"), e);
            }
        }, 0);
    }
    function moduleAt(path) {
        return findByFilePath(path);
    }
    function getChatInputActionButton() {
        var _moduleAt;
        return (_moduleAt = moduleAt("modules/chat_input/native/action_buttons/ChatInputActionButton.tsx")) === null || _moduleAt === void 0 ? void 0 : _moduleAt.default;
    }
    function insertButtons(tree, side) {
        try {
            var _loop = function(button) {
                var index = children.findIndex((c)=>(c === null || c === void 0 ? void 0 : c.key) === "sycord-".concat(button.key));
                if (index !== -1) children.splice(index, 1);
                if (button.side() !== side) return "continue";
                var element = /* @__PURE__ */ jsx(button.render, {}, "sycord-".concat(button.key));
                if (side === "left") children.push(element);
                else children.unshift(element);
            };
            var node = findInReactTree(tree, (n)=>{
                var _n_props;
                return Array.isArray(n === null || n === void 0 ? void 0 : (_n_props = n.props) === null || _n_props === void 0 ? void 0 : _n_props.children);
            });
            if (!node) return tree;
            var { children } = node.props;
            for (var button of chatButtons.values())_loop(button);
        } catch (e) {
            console.error("[Sycord] adding chat input buttons failed", e);
        }
        return tree;
    }
    function patchChatInput() {
        var _loop = function(side) {
            var actions = moduleAt(ACTION_PATHS[side]);
            var unpatch2 = (actions === null || actions === void 0 ? void 0 : actions.default) && afterRender(actions, "default", (_, tree)=>insertButtons(tree, side));
            if (unpatch2) unpatches.push(unpatch2);
            else console.warn("[Sycord] chat input ".concat(side, " actions not found; plugin buttons won't show there"));
        };
        if (unpatchChatInput) return;
        var unpatches = [];
        for (var side of [
            "left",
            "right"
        ])_loop(side);
        unpatchChatInput = ()=>unpatches.forEach((u)=>u());
    }
    function afterRender(module, key, cb) {
        var _component_type;
        var component = module === null || module === void 0 ? void 0 : module[key];
        var patch2 = (holder, name)=>after(name, holder, (param, res)=>{
                var [props] = param;
                return cb(props, res);
            });
        if (typeof component === "function") return patch2(module, key);
        if (typeof (component === null || component === void 0 ? void 0 : component.type) === "function") return patch2(component, "type");
        if (typeof (component === null || component === void 0 ? void 0 : (_component_type = component.type) === null || _component_type === void 0 ? void 0 : _component_type.render) === "function") return patch2(component.type, "render");
        if (typeof (component === null || component === void 0 ? void 0 : component.render) === "function") return patch2(component, "render");
        return null;
    }
    function addChatButton(button) {
        chatButtons.set(button.key, button);
        patchChatInput();
        return ()=>{
            chatButtons.delete(button.key);
            if (!chatButtons.size) {
                unpatchChatInput === null || unpatchChatInput === void 0 ? void 0 : unpatchChatInput();
                unpatchChatInput = null;
            }
        };
    }
    function addToolboxAction(key, action) {
        toolboxActions.set(key, action);
        return ()=>void toolboxActions.delete(key);
    }
    var storeCache, chatButtons, unpatchChatInput, ACTION_PATHS, toolboxActions;
    var init_common = __esm({
        "src/plugins/common.tsx" () {
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_jsx();
            storeCache = /* @__PURE__ */ new Map();
            chatButtons = /* @__PURE__ */ new Map();
            unpatchChatInput = null;
            ACTION_PATHS = {
                left: "modules/chat_input/native/action_buttons/ChatInputActions.tsx",
                right: "modules/chat_input/native/action_buttons/ChatInputRightActions.tsx"
            };
            toolboxActions = /* @__PURE__ */ new Map();
        }
    });
    // src/utils/externalLinks.ts
    function openSafeLink(url) {
        return _async_to_generator(function*() {
            if (!isSafeLink(url)) return false;
            yield Linking.openURL(url.trim());
            return true;
        })();
    }
    var isSafeLink;
    var init_externalLinks = __esm({
        "src/utils/externalLinks.ts" () {
            init_react_native();
            isSafeLink = (url)=>typeof url === "string" && /^(?:https?:\/\/[^\s/?#\\]+|mailto:[^\s]+)/i.test(url.trim()) && !/[\0-\x1f\x7f]/.test(url);
        }
    });
    // src/plugins/hooks.tsx
    function describeError(e) {
        var _error_body;
        if (e instanceof Error) return e.message;
        var error = e;
        var _error_body_message, _ref;
        var message = (_ref = (_error_body_message = error === null || error === void 0 ? void 0 : (_error_body = error.body) === null || _error_body === void 0 ? void 0 : _error_body.message) !== null && _error_body_message !== void 0 ? _error_body_message : error === null || error === void 0 ? void 0 : error.message) !== null && _ref !== void 0 ? _ref : error === null || error === void 0 ? void 0 : error.text;
        if (typeof message === "string" && message) return message;
        if (typeof (error === null || error === void 0 ? void 0 : error.status) === "number") return t("The request failed ({status})", {
            status: error.status
        });
        return String(e);
    }
    function generatedIcon(name) {
        var _moduleAt;
        return (_moduleAt = moduleAt("design/components/Icon/native/redesign/generated/".concat(name, ".tsx"))) === null || _moduleAt === void 0 ? void 0 : _moduleAt[name];
    }
    function loadedMessages(channelId) {
        var _getStore_getMessages, _getStore, _messages_toArray;
        var messages = (_getStore = getStore("MessageStore")) === null || _getStore === void 0 ? void 0 : (_getStore_getMessages = _getStore.getMessages) === null || _getStore_getMessages === void 0 ? void 0 : _getStore_getMessages.call(_getStore, channelId);
        var _messages_toArray1, _ref;
        return (_ref = (_messages_toArray1 = messages === null || messages === void 0 ? void 0 : (_messages_toArray = messages.toArray) === null || _messages_toArray === void 0 ? void 0 : _messages_toArray.call(messages)) !== null && _messages_toArray1 !== void 0 ? _messages_toArray1 : messages === null || messages === void 0 ? void 0 : messages._array) !== null && _ref !== void 0 ? _ref : [];
    }
    function sortDecorators() {
        ordered = [
            ...decorators
        ].sort((param, param1)=>{
            var [a] = param, [b2] = param1;
            var _decoratorOrder_get, _decoratorOrder_get1;
            return ((_decoratorOrder_get = decoratorOrder.get(a)) !== null && _decoratorOrder_get !== void 0 ? _decoratorOrder_get : 0) - ((_decoratorOrder_get1 = decoratorOrder.get(b2)) !== null && _decoratorOrder_get1 !== void 0 ? _decoratorOrder_get1 : 0);
        });
    }
    function redrawMessage(channelId, messageId) {
        needsRedraw.add(messageId);
        dispatchSoon({
            type: "MESSAGE_UPDATE",
            message: {
                id: messageId,
                channel_id: channelId
            }
        });
    }
    function redrawChannel() {
        if (redrawQueued) return;
        redrawQueued = true;
        setTimeout(()=>{
            redrawQueued = false;
            var channelId = currentChannelId();
            if (!channelId) return;
            for (var message of loadedMessages(channelId).slice(-60))redrawMessage(channelId, message.id);
        }, 100);
    }
    function onMessageRow(key, fn) {
        var order = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : RowOrder.ADD;
        if (!unpatchRows) {
            var _RowManager_prototype;
            var RowManager = findByName("RowManager");
            if (typeof (RowManager === null || RowManager === void 0 ? void 0 : (_RowManager_prototype = RowManager.prototype) === null || _RowManager_prototype === void 0 ? void 0 : _RowManager_prototype.generate) !== "function") throw new Error("Discord's message rows weren't found");
            unpatchRows = after("generate", RowManager.prototype, (param, row)=>{
                var [args] = param;
                var message = (row === null || row === void 0 ? void 0 : row.type) === MESSAGE_ROW ? row.message : void 0;
                if (!message || !(args === null || args === void 0 ? void 0 : args.message)) return;
                if (needsRedraw.delete(message.id)) row.changeType = ROW_CHANGED;
                for (var [k, decorate] of ordered){
                    try {
                        decorate(message, args.message);
                    } catch (e) {
                        console.error("[Sycord] ".concat(k, " couldn't decorate a message"), e);
                    }
                }
            });
        }
        decorators.set(key, fn);
        decoratorOrder.set(key, order);
        sortDecorators();
        redrawChannel();
        return ()=>{
            if (decorators.get(key) !== fn) return;
            decorators.delete(key);
            decoratorOrder.delete(key);
            sortDecorators();
            redrawChannel();
            setTimeout(()=>{
                if (decorators.size) return;
                unpatchRows === null || unpatchRows === void 0 ? void 0 : unpatchRows();
                unpatchRows = null;
                needsRedraw.clear();
            }, 1e3);
        };
    }
    var HTTP, toastError, currentChannelId, MESSAGE_ROW, ROW_CHANGED, decorators, decoratorOrder, ordered, needsRedraw, RowOrder, unpatchRows, redrawQueued, OPTION_TYPES;
    var init_hooks = __esm({
        "src/plugins/hooks.tsx" () {
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_react_native();
            init_common();
            init_jsx();
            HTTP = ()=>findByProps("getAPIBaseURL", "get");
            toastError = (e)=>void showToast(describeError(e), findAssetId("CircleXIcon-primary"));
            currentChannelId = ()=>{
                var _getStore_getChannelId, _getStore;
                return (_getStore = getStore("SelectedChannelStore")) === null || _getStore === void 0 ? void 0 : (_getStore_getChannelId = _getStore.getChannelId) === null || _getStore_getChannelId === void 0 ? void 0 : _getStore_getChannelId.call(_getStore);
            };
            MESSAGE_ROW = 1;
            ROW_CHANGED = 2;
            decorators = /* @__PURE__ */ new Map();
            decoratorOrder = /* @__PURE__ */ new Map();
            ordered = [];
            needsRedraw = /* @__PURE__ */ new Set();
            RowOrder = {
                REPLACE: -20,
                ADJUST: -10,
                ADD: 0,
                OVERRIDE: 10,
                HIDE: 100
            };
            unpatchRows = null;
            redrawQueued = false;
            OPTION_TYPES = {
                string: ApplicationCommandOptionType.STRING,
                integer: ApplicationCommandOptionType.INTEGER,
                number: ApplicationCommandOptionType.NUMBER,
                boolean: ApplicationCommandOptionType.BOOLEAN,
                user: ApplicationCommandOptionType.USER,
                channel: ApplicationCommandOptionType.CHANNEL,
                role: ApplicationCommandOptionType.ROLE
            };
        }
    });
    // src/plugins/customProfile/data.ts
    function nitroSinceDate(pd) {
        var now = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new Date();
        if ((pd === null || pd === void 0 ? void 0 : pd.nitroSince) && /^\d{4}-\d{2}-\d{2}$/.test(pd.nitroSince)) {
            var picked = /* @__PURE__ */ new Date("".concat(pd.nitroSince, "T12:00:00"));
            if (!Number.isNaN(picked.getTime())) return picked;
        }
        var since = new Date(now.getTime());
        var _pd_nitroLevel, _NITRO_LEVEL_MONTHS_;
        since.setMonth(since.getMonth() - ((_NITRO_LEVEL_MONTHS_ = NITRO_LEVEL_MONTHS[(_pd_nitroLevel = pd === null || pd === void 0 ? void 0 : pd.nitroLevel) !== null && _pd_nitroLevel !== void 0 ? _pd_nitroLevel : 0]) !== null && _NITRO_LEVEL_MONTHS_ !== void 0 ? _NITRO_LEVEL_MONTHS_ : 0));
        return since;
    }
    function getDecorationUrl(assetId) {
        var animated = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        return "https://cdn.discordapp.com/media/v1/collectibles-shop/".concat(assetId, "/").concat(animated ? "animated" : "static");
    }
    function shopThumbnail(url, width, height) {
        if (!url.startsWith("https://cdn.discordapp.com/")) return url;
        return "".concat(url).concat(url.includes("?") ? "&" : "?", "width=").concat(Math.round(width), "&height=").concat(Math.round(height), "&format=webp");
    }
    function wantsNitroLook(pd) {
        if (!pd || pd.nitro === false) return false;
        if (pd.nitro) return true;
        if (pd.banner) return true;
        if (pd.profileEffectId) return true;
        if (pd.profileFrameId) return true;
        if (pd.accentColor != null) return true;
        if (pd.nitroLevel != null && pd.nitroLevel >= 0) return true;
        if (pd.boostMonths != null && pd.boostMonths >= 0) return true;
        return false;
    }
    function hasAnyCustomData(pd) {
        var _pd_customBadgeIds;
        if (!pd) return false;
        return !!(pd.username || pd.globalName || pd.avatar || pd.banner || pd.bio || pd.pronouns || pd.accentColor != null || pd.accentColor2 != null || pd.profileEffectId || pd.profileFrameId || pd.decorationAsset || pd.nameplate || pd.displayNameStyles || pd.badgeFlags != null && pd.badgeFlags > 0 || ((_pd_customBadgeIds = pd.customBadgeIds) === null || _pd_customBadgeIds === void 0 ? void 0 : _pd_customBadgeIds.length) || pd.tieredBadges && Object.keys(pd.tieredBadges).length || pd.nitroLevel != null && pd.nitroLevel >= 0 || pd.boostMonths != null && pd.boostMonths >= 0 || pd.nitro || pd.appTag || pd.badgeImage || pd.oldName || pd.createdAt);
    }
    function hasCustomBadgesConfigured(pd) {
        var _pd_customBadgeIds;
        if (!pd) return false;
        return !!(pd.badgeFlags != null && pd.badgeFlags > 0 || ((_pd_customBadgeIds = pd.customBadgeIds) === null || _pd_customBadgeIds === void 0 ? void 0 : _pd_customBadgeIds.length) || pd.badgeImage || pd.tieredBadges && Object.keys(pd.tieredBadges).length || pd.nitroLevel != null && pd.nitroLevel >= 0 || pd.boostMonths != null && pd.boostMonths >= 0);
    }
    function buildBadges(data, translate) {
        var _loop = function(id) {
            if (GIFT_IDS.includes(id)) {
                if (giftShown) return "continue";
                giftShown = true;
            }
            var sb = Object.prototype.hasOwnProperty.call(SPECIAL_BADGES, id) ? SPECIAL_BADGES[id] : void 0;
            if (sb) {
                var label = id === "oldname" && data.oldName ? translate(tx("Originally known as {name}"), {
                    name: data.oldName
                }) : translate(sb.label);
                push({
                    key: "sp_".concat(id),
                    icon: sb.icon,
                    label
                });
            } else {
                var found = BADGES.find((b2)=>String(b2.flag) === id);
                if (found) push({
                    key: "flag_".concat(found.flag),
                    icon: found.icon,
                    label: translate(found.label)
                });
            }
        };
        var out = [];
        var keys = /* @__PURE__ */ new Set();
        var push = (badge)=>{
            if (keys.has(badge.key)) return;
            keys.add(badge.key);
            out.push(badge);
        };
        var _data_badgeFlags;
        var f = (_data_badgeFlags = data.badgeFlags) !== null && _data_badgeFlags !== void 0 ? _data_badgeFlags : 0;
        var pushFlag = (flag)=>{
            var b2 = BADGES.find((x)=>x.flag === flag);
            if (b2 && f & flag) push({
                key: "flag_".concat(flag),
                icon: b2.icon,
                label: translate(b2.label)
            });
        };
        pushFlag(FLAG.STAFF);
        if (data.nitroLevel != null && data.nitroLevel >= 0 && NITRO_LEVELS[data.nitroLevel]) {
            var nl = NITRO_LEVELS[data.nitroLevel];
            push({
                key: "nitro",
                icon: nl.icon,
                label: translate(nl.label)
            });
        }
        pushFlag(FLAG.PARTNER);
        pushFlag(FLAG.MOD_ALUMNI);
        pushFlag(FLAG.HYPESQUAD);
        pushFlag(FLAG.BRAVERY);
        pushFlag(FLAG.BRILLIANCE);
        pushFlag(FLAG.BALANCE);
        pushFlag(FLAG.EARLY_SUPPORTER);
        if (data.boostMonths != null && data.boostMonths >= 0 && BOOST_ICONS[data.boostMonths]) {
            push({
                key: "boost",
                icon: BOOST_ICONS[data.boostMonths],
                label: "Server Boost - ".concat(translate(BOOST_LABELS[data.boostMonths]))
            });
        }
        pushFlag(FLAG.BUG_HUNTER_2);
        pushFlag(FLAG.BUG_HUNTER_1);
        pushFlag(FLAG.DEV_VERIFIED);
        pushFlag(FLAG.ACTIVE_DEVELOPER);
        var specialOrder = [
            "oldname",
            "quest",
            "meadow",
            "orbs",
            ...GIFT_IDS
        ];
        var _data_customBadgeIds;
        var ids = [
            ...(_data_customBadgeIds = data.customBadgeIds) !== null && _data_customBadgeIds !== void 0 ? _data_customBadgeIds : []
        ].sort((a, b2)=>{
            var ia = specialOrder.indexOf(a), ib = specialOrder.indexOf(b2);
            return (ia !== -1 ? ia : 999) - (ib !== -1 ? ib : 999);
        });
        var giftShown = false;
        for (var id of ids)_loop(id);
        for (var type of TIERED_BADGES){
            var _data_tieredBadges;
            var tier = (_data_tieredBadges = data.tieredBadges) === null || _data_tieredBadges === void 0 ? void 0 : _data_tieredBadges[type.key];
            if (tier != null && type.tiers[tier]) {
                push({
                    key: "tier_".concat(type.key),
                    icon: type.tiers[tier].icon,
                    label: "".concat(translate(type.label), " - ").concat(translate(type.tiers[tier].label))
                });
            }
        }
        if (data.badgeImage) push({
            key: "custom_image",
            icon: data.badgeImage,
            label: data.badgeLabel || translate("Custom badge")
        });
        return orderBadges(out, data.badgeOrder);
    }
    function orderBadges(badges, order) {
        if (!Array.isArray(order) || !order.length) return badges;
        var rank = /* @__PURE__ */ new Map();
        order.forEach((key, i)=>{
            if (!rank.has(key)) rank.set(key, i);
        });
        var listed = badges.filter((b2)=>rank.has(b2.key)).sort((a, b2)=>rank.get(a.key) - rank.get(b2.key));
        return [
            ...listed,
            ...badges.filter((b2)=>!rank.has(b2.key))
        ];
    }
    var FLAG, OLD_NAME_BADGE_ICON, BADGES, SPECIAL_BADGES, GIFT_IDS, GIFT_TIER_NAMES, NITRO_LEVELS, NITRO_LEVEL_MONTHS, BOOST_LABELS, BOOST_MONTHS, BOOST_ICONS, TIERED_BADGES, AVATAR_DECORATIONS, CollectibleType;
    var init_data = __esm({
        "src/plugins/customProfile/data.ts" () {
            init_libs();
            FLAG = {
                STAFF: 1,
                PARTNER: 2,
                HYPESQUAD: 4,
                BUG_HUNTER_1: 8,
                BRAVERY: 64,
                BRILLIANCE: 128,
                BALANCE: 256,
                EARLY_SUPPORTER: 512,
                BUG_HUNTER_2: 16384,
                DEV_VERIFIED: 131072,
                MOD_ALUMNI: 262144,
                ACTIVE_DEVELOPER: 4194304
            };
            OLD_NAME_BADGE_ICON = "https://cdn.discordapp.com/badge-icons/6de6d34650760ba5551a79732e98ed60.png";
            BADGES = [
                {
                    label: tx("Discord Staff"),
                    flag: FLAG.STAFF,
                    icon: "https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png"
                },
                {
                    label: tx("Partnered Server Owner"),
                    flag: FLAG.PARTNER,
                    icon: "https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png"
                },
                {
                    label: tx("Moderator Programs Alumni"),
                    flag: FLAG.MOD_ALUMNI,
                    icon: "https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png"
                },
                {
                    label: tx("HypeSquad Events"),
                    flag: FLAG.HYPESQUAD,
                    icon: "https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png"
                },
                {
                    label: tx("HypeSquad Bravery"),
                    flag: FLAG.BRAVERY,
                    icon: "https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png"
                },
                {
                    label: tx("HypeSquad Brilliance"),
                    flag: FLAG.BRILLIANCE,
                    icon: "https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png"
                },
                {
                    label: tx("HypeSquad Balance"),
                    flag: FLAG.BALANCE,
                    icon: "https://cdn.discordapp.com/badge-icons/3aa41de486fa12454c3761e8e223442e.png"
                },
                {
                    label: tx("Early Supporter"),
                    flag: FLAG.EARLY_SUPPORTER,
                    icon: "https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png"
                },
                {
                    label: tx("Bug Hunter Level 2"),
                    flag: FLAG.BUG_HUNTER_2,
                    icon: "https://cdn.discordapp.com/badge-icons/848f79194d4be5ff5f81505cbd0ce1e6.png"
                },
                {
                    label: tx("Bug Hunter Level 1"),
                    flag: FLAG.BUG_HUNTER_1,
                    icon: "https://cdn.discordapp.com/badge-icons/2717692c7dca7289b35297368a940dd0.png"
                },
                {
                    label: tx("Early Verified Bot Developer"),
                    flag: FLAG.DEV_VERIFIED,
                    icon: "https://cdn.discordapp.com/badge-icons/6df5892e0f35b051f8b61eace34f4967.png"
                },
                {
                    label: tx("Active Developer"),
                    flag: FLAG.ACTIVE_DEVELOPER,
                    icon: "https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da12695d9.png"
                }
            ];
            SPECIAL_BADGES = {
                oldname: {
                    label: tx("Old username"),
                    icon: OLD_NAME_BADGE_ICON
                },
                quest: {
                    label: tx("Completed a quest"),
                    icon: "https://cdn.discordapp.com/badge-icons/7d9ae358c8c5e118768335dbe68b4fb8.png"
                },
                meadow: {
                    label: tx("Last Meadow Online"),
                    icon: "https://cdn.discordapp.com/badge-icons/ca105ad9cfc8580c765101d17bbb2323.png"
                },
                orbs: {
                    label: tx("Orbs \u2014 Apprentice"),
                    icon: "https://cdn.discordapp.com/badge-icons/83d8a1eb09a8d64e59233eec5d4d5c2d.png"
                },
                gift_patron: {
                    label: tx("Gifting \u2014 Patron"),
                    icon: "https://cdn.discordapp.com/assets/content/5a2c578f82445956549c6454a2d65f8ba35b53f59120a4aa55855098ce5a653d.png"
                },
                gift_champion: {
                    label: tx("Gifting \u2014 Champion"),
                    icon: "https://cdn.discordapp.com/assets/content/ac865fd339fbaa75d77278cd695936f168cd9b88dbbd72fdaeb76174bc0039d3.png"
                },
                gift_luminary: {
                    label: tx("Gifting \u2014 Luminary"),
                    icon: "https://cdn.discordapp.com/assets/content/35885be90179a2b4cc4e29aaf1285fe561c837f037aa805df40e921fd8db4867.png"
                },
                gift_icon: {
                    label: tx("Gifting \u2014 Icon"),
                    icon: "https://cdn.discordapp.com/assets/content/70b46c1ea400bc57e2d5ac937c70b7ef25599feb1c62d7817c257f19051f1460.png"
                },
                gift_hero: {
                    label: tx("Gifting \u2014 Hero"),
                    icon: "https://cdn.discordapp.com/assets/content/779d517e251fd2f6c4d64b4bf5839ea20cc5e061a2f971c7811ab2486ccf4553.png"
                },
                gift_legendary: {
                    label: tx("Gifting \u2014 Legendary"),
                    icon: "https://cdn.discordapp.com/assets/content/eb5ce89c01c7884a614b5be0ebadb0d86215b61b55c04a01d27cffb131b4a070.png"
                }
            };
            GIFT_IDS = [
                "gift_patron",
                "gift_champion",
                "gift_luminary",
                "gift_icon",
                "gift_hero",
                "gift_legendary"
            ];
            GIFT_TIER_NAMES = [
                tx("Patron"),
                tx("Champion"),
                tx("Luminary"),
                tx("Icon"),
                tx("Hero"),
                tx("Legend")
            ];
            NITRO_LEVELS = [
                {
                    label: tx("Nitro (0 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png"
                },
                {
                    label: tx("Bronze (1 month)"),
                    icon: "https://cdn.discordapp.com/badge-icons/4f33c4a9c64ce221936bd256c356f91f.png"
                },
                {
                    label: tx("Silver (3 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/4514fab914bdbfb4ad2fa23df76121a6.png"
                },
                {
                    label: tx("Gold (6 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/2895086c18d5531d499862e41d1155a6.png"
                },
                {
                    label: tx("Platinum (12 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/0334688279c8359120922938dcb1d6f8.png"
                },
                {
                    label: tx("Diamond (24 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/0d61871f72bb9a33a7ae568c1fb4f20a.png"
                },
                {
                    label: tx("Emerald (36 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/11e2d339068b55d3a506cff34d3780f3.png"
                },
                {
                    label: tx("Ruby (60 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4.png"
                },
                {
                    label: tx("Opal (72 months)"),
                    icon: "https://cdn.discordapp.com/badge-icons/5b154df19c53dce2af92c9b61e6be5e2.png"
                }
            ];
            NITRO_LEVEL_MONTHS = [
                0,
                1,
                3,
                6,
                12,
                24,
                36,
                60,
                72
            ];
            BOOST_LABELS = [
                tx("1 Month"),
                tx("2 Months"),
                tx("3 Months"),
                tx("6 Months"),
                tx("9 Months"),
                tx("12 Months"),
                tx("15 Months"),
                tx("18 Months"),
                tx("24 Months")
            ];
            BOOST_MONTHS = [
                1,
                2,
                3,
                6,
                9,
                12,
                15,
                18,
                24
            ];
            BOOST_ICONS = [
                "https://cdn.discordapp.com/badge-icons/51040c70d4f20a921ad6674ff86fc95c.png",
                "https://cdn.discordapp.com/badge-icons/0e4080d1d333bc7ad29ef6528b6f2fb7.png",
                "https://cdn.discordapp.com/badge-icons/72bed924410c304dbe3d00a6e593ff59.png",
                "https://cdn.discordapp.com/badge-icons/df199d2050d3ed4ebf84d64ae83989f8.png",
                "https://cdn.discordapp.com/badge-icons/996b3e870e8a22ce519b3a50e6bdd52f.png",
                "https://cdn.discordapp.com/badge-icons/991c9f39ee33d7537d9f408c3e53141e.png",
                "https://cdn.discordapp.com/badge-icons/cb3ae83c15e970e8f3d410bc62cb8b99.png",
                "https://cdn.discordapp.com/badge-icons/7142225d31238f6387d9f09efaa02759.png",
                "https://cdn.discordapp.com/badge-icons/ec92202290b48d0879b7413d2dde3bab.png"
            ];
            TIERED_BADGES = [
                {
                    key: "account_age",
                    label: tx("Account Age"),
                    tiers: [
                        {
                            label: tx("Seed"),
                            icon: "https://cdn.discordapp.com/assets/content/8da9339b9d405f0194947e607c839b1bd43436211e5bf07fe7f4ce005578e9e4.png"
                        },
                        {
                            label: tx("Sprout"),
                            icon: "https://cdn.discordapp.com/assets/content/f12847ebadd9022c3d67e5b31b5f3608e1ff48a222528fb6059e0fd310fc71b7.png"
                        },
                        {
                            label: tx("Sapling"),
                            icon: "https://cdn.discordapp.com/assets/content/dccc28b53d39406e65e76541d6b940b23a9d31ef418100d77d6eb30c4adb9098.png"
                        },
                        {
                            label: tx("Bud"),
                            icon: "https://cdn.discordapp.com/assets/content/7c0a10981060861722c0216fd6c01a9fd8b10accbd3d6a04dcde275896e82e8b.png"
                        },
                        {
                            label: tx("Blossom"),
                            icon: "https://cdn.discordapp.com/assets/content/52c374af536a4621a65503b4350f7459e3d00f3ed4e3b941c3902c0d9af45f4a.png"
                        },
                        {
                            label: tx("Redwood"),
                            icon: "https://cdn.discordapp.com/assets/content/8041acaf604df1ace1ad2a12fd020513e50dfdd09899dc2e455e622d41c91000.png"
                        },
                        {
                            label: tx("Sequoia"),
                            icon: "https://cdn.discordapp.com/assets/content/7c5a1b1ce27181145c7e37bf6ad323353c14e8db201cfa3cb336292ad9a5d03d.png"
                        },
                        {
                            label: tx("Bristlecone"),
                            icon: "https://cdn.discordapp.com/assets/content/53b3a2b4307df9dfc05a4c9da977baa4a6fd822f5a3d24843f949d1c93398322.png"
                        },
                        {
                            label: tx("Stromatolite"),
                            icon: "https://cdn.discordapp.com/assets/content/d30993594816cc6035041941291dc7a5862e55676ce85eef91f89fd0c59f2931.png"
                        },
                        {
                            label: tx("Primordial"),
                            icon: "https://cdn.discordapp.com/assets/content/1930d04a8a1d0aba6f97b19b7e7b87158ab154ebffd5468d6ada66671285968b.png"
                        }
                    ]
                },
                {
                    key: "streaming",
                    label: tx("Streaming"),
                    tiers: [
                        {
                            label: tx("Newcomer"),
                            icon: "https://cdn.discordapp.com/assets/content/571a6f607289dfc034d5735ea020bb53f29e9d53dcc54ee852f9f070538ff73a.png"
                        },
                        {
                            label: tx("Fledgling"),
                            icon: "https://cdn.discordapp.com/assets/content/3e1ec0a72ca812e53ecd53d55c18c2d9765cc89eee08b1e74f7e0bdbfe2e96a2.png"
                        },
                        {
                            label: tx("Breakout"),
                            icon: "https://cdn.discordapp.com/assets/content/443707ffced738635bb0ee5c054544c67ec9dfab63b03e661bc1295d5399cac7.png"
                        },
                        {
                            label: tx("Standout"),
                            icon: "https://cdn.discordapp.com/assets/content/522de4edcb75e0544633b9ccb55c58d672c4a2fa70a81231bd42bb56cd6555bd.png"
                        },
                        {
                            label: tx("Trendsetter"),
                            icon: "https://cdn.discordapp.com/assets/content/9482ad3a1104986a4cce2979291c733eca0707f6218ddfb6ff36e32e3fd709e9.png"
                        },
                        {
                            label: tx("Headliner"),
                            icon: "https://cdn.discordapp.com/assets/content/2cf2a4ab39800a963efdb900b823dc8ccb23464434f3e11d329851ae566cac22.png"
                        },
                        {
                            label: tx("Star"),
                            icon: "https://cdn.discordapp.com/assets/content/20e0b4ff7fc63681efe95082a69f9bfe7259f1485fa6fa6cebaf709336f42b90.png"
                        },
                        {
                            label: tx("Sensation"),
                            icon: "https://cdn.discordapp.com/assets/content/7ceb7fc55dba1fd4c4c5a9acd8345e3b74bca789bf8503445f3bf89109ae47a4.png"
                        },
                        {
                            label: tx("Visionary"),
                            icon: "https://cdn.discordapp.com/assets/content/5fbabf24366e08c5f7a56219d7d39f29c41034b5bd091573600f07a904af0035.png"
                        },
                        {
                            label: tx("Phenomenon"),
                            icon: "https://cdn.discordapp.com/assets/content/dd20ac476f0bb7ea9a553abc699c0d6b9854a3f802187e3bf9bf2e45c37a766a.png"
                        }
                    ]
                },
                {
                    key: "game_time",
                    label: tx("Game Time"),
                    tiers: [
                        {
                            label: tx("Casual"),
                            icon: "https://cdn.discordapp.com/assets/content/c2844b37da74241525c1001c2ae5dd2719beb0095af8f88dcb35a37ceb0e1892.png"
                        },
                        {
                            label: tx("Recreational"),
                            icon: "https://cdn.discordapp.com/assets/content/157b789531c602542070e680c410d74275e796b6c45cd717292f6d2a59593972.png"
                        },
                        {
                            label: tx("Dedicated"),
                            icon: "https://cdn.discordapp.com/assets/content/d6ab0696aae97fca8e6b2b88d4117f09f9ea895d4f0cebee770564369ff06873.png"
                        },
                        {
                            label: tx("Committed"),
                            icon: "https://cdn.discordapp.com/assets/content/cc1edd8d955872cd9fbd9bafec80c973287817560d0895587686e3e1671a698e.png"
                        },
                        {
                            label: tx("Serious"),
                            icon: "https://cdn.discordapp.com/assets/content/4039caeef586467d50939f3154f87828645d6f1bd699b8f0c1da686b02cefe68.png"
                        },
                        {
                            label: tx("Devoted"),
                            icon: "https://cdn.discordapp.com/assets/content/3d39b6cef7f00fe9e2d51f229034650b900481823af05d09e6537e912de30301.png"
                        },
                        {
                            label: tx("Seasoned"),
                            icon: "https://cdn.discordapp.com/assets/content/46512ce94203c84d7919904acfbd07fc5a8316010a610b8fd6a1cc937e5ac75e.png"
                        },
                        {
                            label: tx("Ironclad"),
                            icon: "https://cdn.discordapp.com/assets/content/9bff716e6bae2ef42dc959bac05a0dfc480bf89484c111ed7fb4aa0332cb22d8.png"
                        },
                        {
                            label: tx("Unshakeable"),
                            icon: "https://cdn.discordapp.com/assets/content/1f51d59934543176d8b585c4e5a62d77ca3677c6e26ae4da74b1b639f9091b5e.png"
                        },
                        {
                            label: tx("Eternal"),
                            icon: "https://cdn.discordapp.com/assets/content/8a62ba720addf7584d3e7f82170104e6a2b35aea4aba5ffc7260cfd706f40c37.png"
                        }
                    ]
                },
                {
                    key: "game_variety",
                    label: tx("Game Variety"),
                    tiers: [
                        {
                            label: tx("Sampler"),
                            icon: "https://cdn.discordapp.com/assets/content/cbd75cae9bca1c49b35eb0d9c189af4c8604b4f69a1de17ae550db9f03cbd371.png"
                        },
                        {
                            label: tx("Dabbler"),
                            icon: "https://cdn.discordapp.com/assets/content/c9fe2cefaf224c0fb73a5fe11476987930809fa307069deb8bbb2f0b99bac545.png"
                        },
                        {
                            label: tx("Enthusiast"),
                            icon: "https://cdn.discordapp.com/assets/content/e016406cec55df228f6e4e7ee9ec5ac10cf0ccd5037c5926da5c26c44e32d374.png"
                        },
                        {
                            label: tx("Ranger"),
                            icon: "https://cdn.discordapp.com/assets/content/7265bc6f9ff0a47962dafe01b6f9c8f75927392aaf48d48c3619d123d2b584f5.png"
                        },
                        {
                            label: tx("Explorer"),
                            icon: "https://cdn.discordapp.com/assets/content/ffd4938d41c57d27fec0f253a54756c40add56f761c5b1471b531d838e8669db.png"
                        },
                        {
                            label: tx("Adventurer"),
                            icon: "https://cdn.discordapp.com/assets/content/dcfdce8dfc254b6e8fa9cfba5dcd918f027e27554c3aa2403fe01eb319cf2194.png"
                        },
                        {
                            label: tx("Voyager"),
                            icon: "https://cdn.discordapp.com/assets/content/183d6521c3696b0b42f73dd9c319307490982a5dffdc34a923b760d82b20916a.png"
                        },
                        {
                            label: tx("Maverick"),
                            icon: "https://cdn.discordapp.com/assets/content/84d4695cdcbb350ad5385c06e87caf06835872135625a8bff6bac300af858412.png"
                        },
                        {
                            label: tx("Polymath"),
                            icon: "https://cdn.discordapp.com/assets/content/1d8d9e3254727d1a1c01b194f2d01ade4525dc8b85c39b877af09768eaf031be.png"
                        },
                        {
                            label: tx("Universalist"),
                            icon: "https://cdn.discordapp.com/assets/content/4731855cd51c1d45fd14dc088b80815ea0562a353b48db369092019fbcb44ec7.png"
                        }
                    ]
                }
            ];
            AVATAR_DECORATIONS = [
                {
                    id: "1144307957425778779",
                    label: "Hearts"
                },
                {
                    id: "1144308196723408958",
                    label: "Hearts Animated"
                },
                {
                    id: "1212569433839636530",
                    label: "Lofi Cafe"
                },
                {
                    id: "1481387347642810480",
                    label: "Winter"
                },
                {
                    id: "1343751617362661526",
                    label: "Magic Orb"
                },
                {
                    id: "1373015260465987705",
                    label: "Dragon"
                },
                {
                    id: "1333866045303423026",
                    label: "Ghost"
                },
                {
                    id: "1144308439720394944",
                    label: "Sakura Drift"
                },
                {
                    id: "1432550258126229565",
                    label: "Neon"
                },
                {
                    id: "1462116613632426014",
                    label: "Cyber City"
                },
                {
                    id: "1462116613682757888",
                    label: "Retro"
                },
                {
                    id: "1144307629225672846",
                    label: "Fire"
                },
                {
                    id: "1341506443718688768",
                    label: "Void"
                },
                {
                    id: "1447654090640330763",
                    label: "Celestial"
                },
                {
                    id: "1483857762890022923",
                    label: "Snowy"
                },
                {
                    id: "1479561706672885811",
                    label: "Ice"
                },
                {
                    id: "1212569856189407352",
                    label: "Cozy"
                },
                {
                    id: "1485784028710830242",
                    label: "New Year"
                },
                {
                    id: "1341506444150702080",
                    label: "Abyss"
                },
                {
                    id: "1232071712695386162",
                    label: "Spring"
                },
                {
                    id: "1220514048068812901",
                    label: "Summer"
                },
                {
                    id: "1427463138634109026",
                    label: "Autumn"
                },
                {
                    id: "1341506443865489408",
                    label: "Darkness"
                },
                {
                    id: "1144003752978829455",
                    label: "Flaming Sword"
                },
                {
                    id: "1144006094134456352",
                    label: "Magical Potion"
                },
                {
                    id: "1144046002110738634",
                    label: "Fairy Sprites"
                },
                {
                    id: "1144048390594908212",
                    label: "Wizard's Staff"
                },
                {
                    id: "1144048977138946230",
                    label: "Glowing Runes"
                },
                {
                    id: "1144049316009353338",
                    label: "Defensive Shield"
                },
                {
                    id: "1144049603109470370",
                    label: "Skull Medallion"
                },
                {
                    id: "1144049924397334651",
                    label: "Treasure and Key"
                },
                {
                    id: "1207047014769234001",
                    label: "Fire Element"
                },
                {
                    id: "1207047597294886923",
                    label: "Water"
                },
                {
                    id: "1207047808838799410",
                    label: "Air"
                },
                {
                    id: "1207048049571139584",
                    label: "Earth"
                },
                {
                    id: "1207048289610899526",
                    label: "Lightning"
                },
                {
                    id: "1207048656289534022",
                    label: "Balance"
                },
                {
                    id: "1232070870093008937",
                    label: "Stardust"
                },
                {
                    id: "1232071157746765906",
                    label: "Black Hole"
                },
                {
                    id: "1232071712695386162",
                    label: "Constellations"
                },
                {
                    id: "1232072121950146560",
                    label: "Solar Orbit"
                },
                {
                    id: "1232072520249643028",
                    label: "UFO"
                },
                {
                    id: "1232072859485208687",
                    label: "Astronaut Helmet"
                },
                {
                    id: "1197344326133502032",
                    label: "Glitch"
                },
                {
                    id: "1197344396983664670",
                    label: "Cybernetic"
                },
                {
                    id: "1197344575832981605",
                    label: "Digital Sunrise"
                },
                {
                    id: "1197344636558114986",
                    label: "Implant"
                }
            ];
            CollectibleType = {
                AVATAR_DECORATION: 0,
                PROFILE_EFFECT: 1,
                NAMEPLATE: 2,
                PROFILE_FRAME: 3
            };
        }
    });
    // src/plugins/customProfile/discordTables.ts
    function enumOf(named) {
        for(var _len = arguments.length, members = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
            members[_key - 1] = arguments[_key];
        }
        try {
            var _findByProps;
            var _findByProps_named;
            return (_findByProps_named = (_findByProps = findByProps(named)) === null || _findByProps === void 0 ? void 0 : _findByProps[named]) !== null && _findByProps_named !== void 0 ? _findByProps_named : findByProps(...members);
        } catch (e) {
            return void 0;
        }
    }
    function options(values) {
        if (!values || typeof values !== "object") return [];
        return Object.entries(values).filter((entry)=>Number.isInteger(entry[1]) && Number.isNaN(Number(entry[0])) && !entry[0].startsWith("TEST") && entry[0] !== "UNSPECIFIED").map((param)=>{
            var [key, id] = param;
            return {
                id,
                name: key.toLowerCase().split("_").filter(Boolean).map((word)=>word[0].toUpperCase() + word.slice(1)).join(" ")
            };
        });
    }
    function nameplatePalettes() {
        try {
            var _findByProps;
            var table = (_findByProps = findByProps("NAMEPLATE_PALETTES")) === null || _findByProps === void 0 ? void 0 : _findByProps.NAMEPLATE_PALETTES;
            if (table && typeof table === "object") {
                var names = Object.keys(table).filter((name)=>/^[a-z_]{1,40}$/.test(name));
                if (names.length) return new Set(names);
            }
        } catch (e) {}
        return null;
    }
    var KNOWN_PALETTES, nameFonts, nameEffects;
    var init_discordTables = __esm({
        "src/plugins/customProfile/discordTables.ts" () {
            init_libs();
            KNOWN_PALETTES = /* @__PURE__ */ new Set([
                "crimson",
                "berry",
                "sky",
                "teal",
                "forest",
                "bubble_gum",
                "violet",
                "cobalt",
                "clover",
                "lemon",
                "white",
                "black"
            ]);
            nameFonts = ()=>options(enumOf("DisplayNameFont", "CHICLE", "DEFAULT"));
            nameEffects = ()=>options(enumOf("DisplayNameEffect", "SOLID", "GRADIENT", "NEON", "GUMMY"));
        }
    });
    // src/plugins/customProfile/sharingFormat.ts
    function sanitizeShared(raw) {
        if (!isRecord(raw)) return null;
        var r = raw;
        var out = {};
        var set = (key, value)=>{
            if (value !== void 0) out[key] = value;
        };
        set("username", shown(r.username, 32));
        set("globalName", shown(r.globalName, 32));
        set("bio", shown(r.bio, 400, HIDDEN_IN_BIO));
        set("pronouns", shown(r.pronouns, 40));
        set("oldName", shown(r.oldName, 32));
        set("avatar", imageOk(text(r.avatar, MAX_PICTURE_LINK), DISCORD_CDN));
        set("banner", imageOk(text(r.banner, MAX_PICTURE_LINK), DISCORD_CDN));
        set("badgeImage", imageOk(text(r.badgeImage, MAX_PICTURE_LINK), BADGE_IMAGE));
        set("badgeLabel", typeof r.badgeLabel === "string" ? shown(r.badgeLabel.slice(0, 30), 30) : void 0);
        set("accentColor", int(r.accentColor, 0, 16777215));
        set("accentColor2", int(r.accentColor2, 0, 16777215));
        set("badgeFlags", int(r.badgeFlags, 0, Math.pow(2, 31) - 1));
        set("nitroLevel", int(r.nitroLevel, 0, 20));
        set("nitroSince", matching(r.nitroSince, DATE));
        set("boostMonths", int(r.boostMonths, 0, 30));
        if (typeof r.nitro === "boolean") out.nitro = r.nitro;
        if (typeof r.appTag === "boolean") out.appTag = r.appTag;
        var decoration = matching(r.decorationAsset, DECORATION);
        if (decoration && !isObjectsOwnName(decoration)) out.decorationAsset = decoration;
        set("profileEffectId", matching(r.profileEffectId, SNOWFLAKE));
        set("profileFrameId", matching(r.profileFrameId, SNOWFLAKE));
        if (Array.isArray(r.customBadgeIds) && r.customBadgeIds.length <= 40) {
            var ids = [
                ...new Set(r.customBadgeIds.filter((id)=>matching(id, TOKEN) && !isObjectsOwnName(id)))
            ];
            if (ids.length) out.customBadgeIds = ids;
        }
        if (Array.isArray(r.badgeOrder) && r.badgeOrder.length <= 60) {
            var order = [
                ...new Set(r.badgeOrder.filter((key)=>matching(key, TOKEN) && !isObjectsOwnName(key)))
            ];
            if (order.length) out.badgeOrder = order;
        }
        if (isRecord(r.tieredBadges)) {
            var tiers = {};
            for (var [key, tier] of Object.entries(r.tieredBadges).slice(0, 20)){
                if (matching(key, TOKEN) && !isObjectsOwnName(key) && int(tier, 0, 20) !== void 0) tiers[key] = tier;
            }
            if (Object.keys(tiers).length) out.tieredBadges = tiers;
        }
        var plate = r.nameplate;
        if (isRecord(plate)) {
            var skuId = matching(plate.skuId, SNOWFLAKE), asset = matching(plate.asset, ASSET_PATH);
            if (skuId && asset) {
                out.nameplate = {
                    skuId,
                    asset
                };
                var label = shown(plate.label, 80), palette = matching(plate.palette, PALETTE);
                if (label) out.nameplate.label = label;
                if (palette && !isObjectsOwnName(palette)) out.nameplate.palette = palette;
            }
        }
        var styles = r.displayNameStyles;
        if (isRecord(styles) && Array.isArray(styles.colors) && styles.colors.length <= 4) {
            var fontId = int(styles.fontId, 0, 1e6), effectId = int(styles.effectId, 0, 1e6);
            var colors = styles.colors.filter((color)=>int(color, 0, 16777215) !== void 0);
            if (fontId !== void 0 && effectId !== void 0 && colors.length) out.displayNameStyles = {
                fontId,
                effectId,
                colors
            };
        }
        return Object.keys(out).length ? out : null;
    }
    function readProfileMessage(content) {
        var _loop = function(key) {
            var _files_find;
            var ref = raw[key];
            if (typeof ref === "string" && ref.startsWith("att:")) raw[key] = (_files_find = files.find((file)=>(file === null || file === void 0 ? void 0 : file.filename) === ref.slice(4))) === null || _files_find === void 0 ? void 0 : _files_find.url;
        };
        var attachments = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
        if (typeof content !== "string" || !content.startsWith(PREFIX)) return null;
        var raw;
        try {
            raw = JSON.parse(content.slice(PREFIX.length));
        } catch (e) {
            return null;
        }
        if (!isRecord(raw)) return null;
        var files = Array.isArray(attachments) ? attachments : [];
        for (var key of [
            "avatar",
            "banner",
            "badgeImage"
        ])_loop(key);
        var _sanitizeShared;
        return (_sanitizeShared = sanitizeShared(raw)) !== null && _sanitizeShared !== void 0 ? _sanitizeShared : {};
    }
    function pictureOf(url, key) {
        var match = /^data:(image\/(png|jpeg|gif|webp));base64,(.+)$/.exec(url);
        if (!match) return null;
        return {
            key,
            filename: "".concat(key, ".").concat(match[2] === "jpeg" ? "jpg" : match[2]),
            mime: match[1],
            base64: match[3]
        };
    }
    function writeProfileMessage(data) {
        var shared = {};
        var _sanitizeShared;
        var checked = (_sanitizeShared = sanitizeShared(_object_spread_props(_object_spread({}, data), {
            avatar: void 0,
            banner: void 0,
            badgeImage: void 0
        }))) !== null && _sanitizeShared !== void 0 ? _sanitizeShared : {};
        for (var key of Object.keys(data)){
            if (!SHARED_KEYS.includes(key) || PRIVATE_KEYS.includes(key)) continue;
            if (key === "avatar" || key === "banner" || key === "badgeImage") shared[key] = data[key];
            else if (checked[key] !== void 0) shared[key] = checked[key];
        }
        var pictures = [];
        for (var key1 of [
            "avatar",
            "banner",
            "badgeImage"
        ]){
            var value = data[key1];
            if (typeof value !== "string" || !value) {
                delete shared[key1];
                continue;
            }
            if (value.startsWith("data:")) {
                var picture = pictureOf(value, key1);
                if (picture) {
                    pictures.push(picture);
                    shared[key1] = "att:".concat(picture.filename);
                    continue;
                }
            }
            if (!imageOk(value, key1 === "badgeImage" ? BADGE_IMAGE : DISCORD_CDN) || value.length > MAX_PICTURE_LINK) delete shared[key1];
        }
        var content = PREFIX + JSON.stringify(shared);
        if (content.length > MAX_CONTENT && typeof shared.bio === "string") {
            shared.bio = shared.bio.slice(0, Math.max(0, shared.bio.length - (content.length - MAX_CONTENT) - 1));
            content = PREFIX + JSON.stringify(shared);
        }
        if (content.length > MAX_CONTENT) {
            delete shared.bio;
            content = PREFIX + JSON.stringify(shared);
        }
        return {
            content,
            pictures,
            fits: content.length <= MAX_CONTENT
        };
    }
    function withoutPictures(content, keys) {
        if (!keys.length || !content.startsWith(PREFIX)) return content;
        var shared = JSON.parse(content.slice(PREFIX.length));
        for (var key of keys)delete shared[key];
        return PREFIX + JSON.stringify(shared);
    }
    function fingerprint(data) {
        var _data_avatar, _data_banner, _data_badgeImage;
        var _data_avatar_length, _data_banner_length, _data_badgeImage_length;
        var text2 = data ? "".concat(writeProfileMessage(data).content + ((_data_avatar_length = (_data_avatar = data.avatar) === null || _data_avatar === void 0 ? void 0 : _data_avatar.length) !== null && _data_avatar_length !== void 0 ? _data_avatar_length : 0), ":").concat((_data_banner_length = (_data_banner = data.banner) === null || _data_banner === void 0 ? void 0 : _data_banner.length) !== null && _data_banner_length !== void 0 ? _data_banner_length : 0, ":").concat((_data_badgeImage_length = (_data_badgeImage = data.badgeImage) === null || _data_badgeImage === void 0 ? void 0 : _data_badgeImage.length) !== null && _data_badgeImage_length !== void 0 ? _data_badgeImage_length : 0) : "";
        var hash = 2166136261;
        for(var i = 0; i < text2.length; i++)hash = Math.imul(hash ^ text2.charCodeAt(i), 16777619);
        return "".concat((hash >>> 0).toString(36), ".").concat(text2.length);
    }
    function base64ToBytes(b64) {
        var clean = b64.replace(/\s+/g, "");
        if (clean.length % 4 === 1 || !/^[A-Za-z0-9+/]*={0,2}$/.test(clean)) return null;
        var body = clean.replace(/=+$/, "");
        var out = new Uint8Array(Math.floor(body.length * 3 / 4));
        var buffer = 0, bits = 0, n = 0;
        for (var char of body){
            buffer = (buffer << 6 | BASE64_INDEX.get(char)) & 16777215;
            bits += 6;
            if (bits >= 8) {
                bits -= 8;
                out[n++] = buffer >> bits & 255;
            }
        }
        return n === out.length ? out : out.slice(0, n);
    }
    var PREFIX, MAX_CONTENT, DISCORD_CDN, BADGE_IMAGE, serverImages, imageOk, TOKEN, SNOWFLAKE, ASSET_PATH, DATE, UNSAFE_KEYS, DECORATION, PALETTE, MAX_PICTURE_LINK, HIDDEN, HIDDEN_IN_BIO, isObjectsOwnName, PRIVATE_KEYS, SHARED_KEYS, text, shown, int, matching, isRecord, EMPTY_PROFILE_MESSAGE, isEmptyProfile, newer, BASE64, BASE64_INDEX;
    var init_sharingFormat = __esm({
        "src/plugins/customProfile/sharingFormat.ts" () {
            PREFIX = "ecp1 ";
            MAX_CONTENT = 2e3;
            DISCORD_CDN = /^https:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/[^\s"'<>]+$/;
            BADGE_IMAGE = /^https:\/\/(?:(?:cdn|media)\.discordapp\.(?:com|net)\/[^\s"'<>]+|i\.imgur\.com\/[A-Za-z0-9]{4,20}\.(?:png|jpe?g|gif|webp))$/;
            serverImages = null;
            imageOk = (value, pattern)=>typeof value === "string" && (pattern.test(value) || !!serverImages && value.startsWith("".concat(serverImages, "/img/")) && /^[\w./-]+$/.test(value.slice(serverImages.length + 5)) && !value.includes("..")) ? value : void 0;
            TOKEN = /^[\w.-]{1,80}$/;
            SNOWFLAKE = /^\d{1,25}$/;
            ASSET_PATH = /^(?!.*\.\.)[\w\-./]{1,160}$/;
            DATE = /^\d{4}-\d{2}-\d{2}$/;
            UNSAFE_KEYS = /* @__PURE__ */ new Set([
                "__proto__",
                "constructor",
                "prototype"
            ]);
            DECORATION = /^[A-Za-z0-9_-]{1,80}$/;
            PALETTE = /^[a-z][a-z_]{0,23}$/;
            MAX_PICTURE_LINK = 1024;
            HIDDEN = /[\u0000-\u001f\u007f\u200b-\u200f\u2060\u202a-\u202e\u2066-\u2069\ufeff]/g;
            HIDDEN_IN_BIO = /[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u2060\u202a-\u202e\u2066-\u2069\ufeff]/g;
            isObjectsOwnName = (key)=>key in {} || UNSAFE_KEYS.has(key);
            PRIVATE_KEYS = [
                "email",
                "phone",
                "createdAt",
                "copiedUserId"
            ];
            SHARED_KEYS = [
                "username",
                "globalName",
                "bio",
                "pronouns",
                "oldName",
                "avatar",
                "banner",
                "accentColor",
                "accentColor2",
                "badgeFlags",
                "nitroLevel",
                "nitroSince",
                "boostMonths",
                "nitro",
                "appTag",
                "badgeImage",
                "badgeLabel",
                "decorationAsset",
                "profileEffectId",
                "profileFrameId",
                "customBadgeIds",
                "badgeOrder",
                "tieredBadges",
                "nameplate",
                "displayNameStyles"
            ];
            text = (value, max)=>typeof value === "string" && value.length <= max ? value : void 0;
            shown = function(value, max) {
                var hidden = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : HIDDEN;
                var _text;
                return ((_text = text(value, max)) === null || _text === void 0 ? void 0 : _text.replace(hidden, "")) || void 0;
            };
            int = (value, min, max)=>Number.isInteger(value) && value >= min && value <= max ? value : void 0;
            matching = (value, pattern)=>typeof value === "string" && pattern.test(value) ? value : void 0;
            isRecord = (value)=>!!value && typeof value === "object" && !Array.isArray(value);
            EMPTY_PROFILE_MESSAGE = "".concat(PREFIX, "{}");
            isEmptyProfile = (data)=>!data || Object.keys(data).length === 0;
            newer = (a, b2)=>a.length !== b2.length ? a.length > b2.length : a > b2;
            BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            BASE64_INDEX = new Map([
                ...BASE64
            ].map((c, i)=>[
                    c,
                    i
                ]));
        }
    });
    // src/plugins/customProfile/sharing.ts
    function saveCache() {
        clearTimeout(cacheWriteTimer);
        cacheWriteTimer = void 0;
        var snapshot = cache;
        cacheWrite = cacheWrite.then(()=>cacheStore().set(snapshot)).catch((err)=>logger.warn("Couldn't keep the shared profiles", err));
        return cacheWrite;
    }
    function saveCacheSoon() {
        cacheWriteTimer !== null && cacheWriteTimer !== void 0 ? cacheWriteTimer : cacheWriteTimer = setTimeout(saveCache, CACHE_WRITE_DELAY);
    }
    function parsePublished(raw) {
        var accounts2 = {};
        if ((raw === null || raw === void 0 ? void 0 : raw.accounts) && typeof raw.accounts === "object") {
            for (var [id, entry] of Object.entries(raw.accounts)){
                if (!SNOWFLAKE.test(id) || typeof (entry === null || entry === void 0 ? void 0 : entry.f) !== "string") continue;
                var left = Array.isArray(entry.o) ? [
                    ...new Set(entry.o.filter(isMessageId))
                ].slice(-10) : [];
                accounts2[id] = _object_spread({
                    f: entry.f,
                    m: isMessageId(entry.m) ? entry.m : void 0
                }, left.length ? {
                    o: left
                } : {});
            }
        }
        var offered = Array.isArray(raw === null || raw === void 0 ? void 0 : raw.offered) ? raw.offered.filter((id)=>typeof id === "string" && SNOWFLAKE.test(id)).slice(-50) : [];
        return {
            accounts: accounts2,
            notMemberWarned: (raw === null || raw === void 0 ? void 0 : raw.notMemberWarned) === true,
            offered
        };
    }
    function writePublished(change) {
        return _async_to_generator(function*() {
            var current = yield readPublished();
            change(current);
            publishedWrite = publishedWrite.then(()=>publishedStore().set(current)).catch((err)=>logger.warn("Couldn't remember the shared profile", err));
            yield publishedWrite;
        })();
    }
    function takeMessage(message) {
        var target = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : cache;
        var _message_author;
        var author = message === null || message === void 0 ? void 0 : (_message_author = message.author) === null || _message_author === void 0 ? void 0 : _message_author.id;
        var id = message === null || message === void 0 ? void 0 : message.id;
        if (typeof author !== "string" || !SNOWFLAKE.test(author) || !isMessageId(id) || typeof message.content !== "string") return false;
        if (target.newest == null || newer(id, target.newest)) target.newest = id;
        var current = entryOf(target, author);
        if (current && current.m !== id && !newer(id, current.m)) return false;
        var data = readProfileMessage(message.content, Array.isArray(message.attachments) ? message.attachments : []);
        if (!data) {
            if ((current === null || current === void 0 ? void 0 : current.m) !== id) return false;
            delete target.profiles[author];
            return true;
        }
        if ((current === null || current === void 0 ? void 0 : current.m) === id && JSON.stringify(current.d) === JSON.stringify(data)) return false;
        target.profiles[author] = {
            m: id,
            d: data
        };
        return true;
    }
    function dropMessage(messageId) {
        for (var [author, entry] of Object.entries(cache.profiles)){
            if (entry.m === messageId) {
                delete cache.profiles[author];
                return author;
            }
        }
        return null;
    }
    function http() {
        var module = HTTP();
        if (typeof (module === null || module === void 0 ? void 0 : module.get) !== "function") throw new Error("Discord's HTTP module wasn't found");
        return module;
    }
    function fetchPage(query) {
        return _async_to_generator(function*() {
            var params = Object.entries(_object_spread({
                limit: "100"
            }, query)).map((param)=>{
                var [k, v] = param;
                return "".concat(k, "=").concat(encodeURIComponent(v));
            }).join("&");
            var res = yield http().get({
                url: "".concat(MESSAGES_URL, "?").concat(params),
                retries: 2,
                oldFormErrors: true
            });
            return Array.isArray(res === null || res === void 0 ? void 0 : res.body) ? res.body : [];
        })();
    }
    function sync() {
        return _async_to_generator(function*() {
            if (!isInProfilesServer()) return;
            var run = generation;
            var full = !cache.newest || Date.now() - cache.fullAt > FULL_SYNC_EVERY || cache.channel !== PROFILES_CHANNEL_ID;
            var before2 = new Map(Object.entries(cache.profiles).map((param)=>{
                var [id, entry] = param;
                return [
                    id,
                    entry.m
                ];
            }));
            if (full) {
                var fresh = _object_spread_props(_object_spread({}, emptyCache()), {
                    fullAt: Date.now()
                });
                var live = takenLive = /* @__PURE__ */ new Set();
                var dropped = droppedLive = /* @__PURE__ */ new Set();
                try {
                    var oldest;
                    for(var pages = 0; pages < MAX_PAGES; pages++){
                        var _page_;
                        var page = yield fetchPage(oldest ? {
                            before: oldest
                        } : {});
                        if (run !== generation) return;
                        for (var message of page)takeMessage(message, fresh);
                        var last = (_page_ = page[page.length - 1]) === null || _page_ === void 0 ? void 0 : _page_.id;
                        if (page.length < 100 || typeof last !== "string" || last === oldest) break;
                        oldest = last;
                        yield sleep(PAGE_DELAY);
                    }
                    for (var [author, entry] of Object.entries(fresh.profiles)){
                        if (dropped.has(entry.m)) delete fresh.profiles[author];
                    }
                    for (var author1 of live){
                        var live2 = entryOf(cache, author1), read = entryOf(fresh, author1);
                        if (live2 && (!read || newer(live2.m, read.m))) fresh.profiles[author1] = live2;
                    }
                    if (cache.newest && (!fresh.newest || newer(cache.newest, fresh.newest))) fresh.newest = cache.newest;
                    cache = fresh;
                } finally{
                    if (takenLive === live) takenLive = null;
                    if (droppedLive === dropped) droppedLive = null;
                }
            } else {
                var after2 = cache.newest;
                for(var pages1 = 0; pages1 < MAX_PAGES; pages1++){
                    var page1 = yield fetchPage({
                        after: after2
                    });
                    if (run !== generation) return;
                    for (var message1 of page1)takeMessage(message1);
                    if (page1.length < 100) break;
                    var next = page1.reduce((max, message)=>typeof (message === null || message === void 0 ? void 0 : message.id) === "string" && SNOWFLAKE.test(message.id) && newer(message.id, max) ? message.id : max, after2);
                    if (next === after2) break;
                    after2 = next;
                    yield sleep(PAGE_DELAY);
                }
            }
            if (run !== generation) return;
            var changed = [
                .../* @__PURE__ */ new Set([
                    ...before2.keys(),
                    ...Object.keys(cache.profiles)
                ])
            ].filter((id)=>{
                var _cache_profiles_id;
                return before2.get(id) !== ((_cache_profiles_id = cache.profiles[id]) === null || _cache_profiles_id === void 0 ? void 0 : _cache_profiles_id.m);
            });
            if (changed.length) {
                onChange(changed);
                yield saveCache();
            }
        })();
    }
    function syncSoon() {
        if (syncing) return syncing;
        var current = sync().catch((err)=>logger.warn("Couldn't read shared profiles", err)).finally(()=>{
            if (syncing === current) syncing = void 0;
        });
        return syncing = current;
    }
    function onMessageCreate(param) {
        var { message, channelId } = param;
        if ((channelId !== null && channelId !== void 0 ? channelId : message === null || message === void 0 ? void 0 : message.channel_id) !== PROFILES_CHANNEL_ID) return;
        if (takeMessage(message)) {
            takenLive === null || takenLive === void 0 ? void 0 : takenLive.add(message.author.id);
            onChange([
                message.author.id
            ]);
            saveCacheSoon();
        }
    }
    function onMessageDelete(param) {
        var { id, channelId } = param;
        if (channelId !== PROFILES_CHANNEL_ID || typeof id !== "string") return;
        droppedLive === null || droppedLive === void 0 ? void 0 : droppedLive.add(id);
        var author = dropMessage(id);
        if (author) {
            onChange([
                author
            ]);
            saveCacheSoon();
        }
    }
    function onMessageDeleteBulk(param) {
        var { ids, channelId } = param;
        if (channelId !== PROFILES_CHANNEL_ID || !Array.isArray(ids)) return;
        var authors = [];
        for (var id of ids){
            if (typeof id !== "string") continue;
            droppedLive === null || droppedLive === void 0 ? void 0 : droppedLive.add(id);
            var author = dropMessage(id);
            if (author) authors.push(author);
        }
        if (authors.length) {
            onChange(authors);
            saveCacheSoon();
        }
    }
    function latestKnown(event) {
        var ids = [];
        try {
            var _getStore_lastMessageId, _getStore;
            ids.push((_getStore = getStore("ReadStateStore")) === null || _getStore === void 0 ? void 0 : (_getStore_lastMessageId = _getStore.lastMessageId) === null || _getStore_lastMessageId === void 0 ? void 0 : _getStore_lastMessageId.call(_getStore, PROFILES_CHANNEL_ID));
        } catch (e) {}
        for (var channel of Array.isArray(event === null || event === void 0 ? void 0 : event.channels) ? event.channels : []){
            var _channel_lastMessageId;
            if ((channel === null || channel === void 0 ? void 0 : channel.id) === PROFILES_CHANNEL_ID) ids.push((_channel_lastMessageId = channel.lastMessageId) !== null && _channel_lastMessageId !== void 0 ? _channel_lastMessageId : channel.last_message_id);
        }
        return ids.filter((id)=>typeof id === "string" && SNOWFLAKE.test(id)).reduce((max, id)=>!max || newer(id, max) ? id : max, null);
    }
    function onPassiveUpdate(event) {
        var latest = latestKnown(event);
        if (!latest || latest === askedFor || cache.newest && !newer(latest, cache.newest) || passiveTimer) return;
        askedFor = latest;
        passiveTimer = setTimeout(()=>{
            passiveTimer = void 0;
            syncSoon();
        }, 300 + Math.random() * PASSIVE_SPREAD);
    }
    function onGuildCreate(event, read) {
        var _event_guild;
        var _event_guild_id;
        if (((_event_guild_id = event === null || event === void 0 ? void 0 : (_event_guild = event.guild) === null || _event_guild === void 0 ? void 0 : _event_guild.id) !== null && _event_guild_id !== void 0 ? _event_guild_id : event === null || event === void 0 ? void 0 : event.guildId) !== PROFILES_GUILD_ID) return;
        if (Date.now() - connectedAt < 2e4) return;
        sharePendingSoon(3e3);
        if (!read) return;
        var run = generation;
        clearTimeout(firstSyncTimer);
        firstSyncTimer = setTimeout(()=>{
            if (run === generation) syncSoon();
        }, 2e3);
    }
    function startSharing(changed, options2) {
        return _async_to_generator(function*() {
            stopSharing();
            var run = ++generation;
            onChange = changed;
            ({ mine: getMine, offer } = options2);
            if (options2.logger) ({ logger } = options2);
            connectedAt = Date.now();
            unsubscribes.push(subscribe("CONNECTION_OPEN", ()=>{
                connectedAt = Date.now();
                sharePendingSoon();
            }), subscribe("GUILD_CREATE", (event)=>onGuildCreate(event, options2.read)));
            sharePendingSoon();
            var saved2 = yield Promise.resolve().then(()=>cacheStore().get()).catch(()=>null);
            if (run !== generation) return;
            if ((saved2 === null || saved2 === void 0 ? void 0 : saved2.profiles) && typeof saved2.profiles === "object" && saved2.channel === PROFILES_CHANNEL_ID) {
                var loaded = {
                    channel: PROFILES_CHANNEL_ID,
                    newest: isMessageId(saved2.newest) ? saved2.newest : null,
                    // A time that hasn't come yet would put off reading the whole channel again, which is what drops the
                    // profiles that were removed, for as long as it likes
                    fullAt: typeof saved2.fullAt === "number" && saved2.fullAt > 0 && saved2.fullAt <= Date.now() ? saved2.fullAt : 0,
                    profiles: {}
                };
                for (var [id, entry] of Object.entries(saved2.profiles)){
                    var data = isEmptyRecord(entry === null || entry === void 0 ? void 0 : entry.d) ? {} : sanitizeShared(entry === null || entry === void 0 ? void 0 : entry.d);
                    if (data && SNOWFLAKE.test(id) && isMessageId(entry.m)) loaded.profiles[id] = {
                        m: entry.m,
                        d: data
                    };
                }
                for (var [id1, entry1] of Object.entries(cache.profiles))loaded.profiles[id1] = entry1;
                if (cache.newest && (!loaded.newest || newer(cache.newest, loaded.newest))) loaded.newest = cache.newest;
                cache = loaded;
                if (hasSharedProfiles()) onChange(sharedProfileIds());
            }
            if (!options2.read) return;
            unsubscribes.push(subscribe("MESSAGE_CREATE", onMessageCreate), subscribe("MESSAGE_UPDATE", onMessageCreate), subscribe("MESSAGE_DELETE", onMessageDelete), subscribe("MESSAGE_DELETE_BULK", onMessageDeleteBulk), subscribe("PASSIVE_UPDATE_V2", onPassiveUpdate));
            syncTimer = setInterval(syncSoon, SYNC_EVERY);
            firstSyncTimer = setTimeout(syncSoon, 15e3);
        })();
    }
    function stopSharing() {
        if (cacheWriteTimer) saveCache();
        generation++;
        for (var unsubscribe of unsubscribes.splice(0)){
            try {
                unsubscribe();
            } catch (e) {}
        }
        clearTimeout(pendingTimer);
        clearInterval(syncTimer);
        clearTimeout(firstSyncTimer);
        clearTimeout(passiveTimer);
        clearTimeout(retryTimer);
        pendingTimer = syncTimer = firstSyncTimer = passiveTimer = retryTimer = void 0;
        syncing = void 0;
        takenLive = droppedLive = null;
        askedFor = null;
        retryAt = 0;
        getMine = ()=>null;
        offer = void 0;
        var ids = sharedProfileIds();
        cache = _object_spread_props(_object_spread({}, cache), {
            profiles: {}
        });
        if (ids.length) onChange(ids);
    }
    function put(url, mime, bytes) {
        return new Promise((resolve, reject)=>{
            var xhr = new XMLHttpRequest();
            xhr.open("PUT", url);
            xhr.setRequestHeader("Content-Type", mime);
            xhr.timeout = UPLOAD_TIMEOUT;
            xhr.onload = ()=>xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error("The upload failed (".concat(xhr.status, ")")));
            xhr.onerror = ()=>reject(new Error("The upload failed"));
            xhr.ontimeout = ()=>reject(new Error("The upload took too long"));
            xhr.send(bytes);
        });
    }
    function upload(picture) {
        return _async_to_generator(function*() {
            var _res_body_attachments, _res_body;
            var bytes = base64ToBytes(picture.base64);
            if (!(bytes === null || bytes === void 0 ? void 0 : bytes.length)) throw new Error("".concat(picture.filename, " isn't a picture"));
            var res = yield http().post({
                url: "/channels/".concat(PROFILES_CHANNEL_ID, "/attachments"),
                body: {
                    files: [
                        {
                            id: "0",
                            filename: picture.filename,
                            file_size: bytes.length,
                            is_clip: false
                        }
                    ]
                },
                oldFormErrors: true
            });
            var slot = res === null || res === void 0 ? void 0 : (_res_body = res.body) === null || _res_body === void 0 ? void 0 : (_res_body_attachments = _res_body.attachments) === null || _res_body_attachments === void 0 ? void 0 : _res_body_attachments[0];
            if (typeof (slot === null || slot === void 0 ? void 0 : slot.upload_url) !== "string" || !/^https:\/\/[^\s/]+\//i.test(slot.upload_url) || typeof slot.upload_filename !== "string") {
                throw new Error("Discord didn't say where to upload ".concat(picture.filename));
            }
            yield put(slot.upload_url, picture.mime, bytes);
            return {
                filename: picture.filename,
                uploaded_filename: slot.upload_filename
            };
        })();
    }
    function sharePendingSoon() {
        var delay = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 2e4;
        clearTimeout(pendingTimer);
        var run = generation;
        pendingTimer = setTimeout(()=>{
            if (run === generation) sharePending().catch((err)=>logger.warn("Couldn't share the profile", err));
        }, delay);
    }
    function sharePending() {
        return _async_to_generator(function*() {
            var _published2_accounts_mine_id_o;
            var run = generation;
            var mine = getMine();
            var ask = offer;
            if (!mine || !isInProfilesServer()) return;
            var published2 = yield readPublished();
            if (run !== generation) return;
            if (published2.accounts[mine.id] === void 0) {
                if (mine.data && ask && !published2.offered.includes(mine.id)) {
                    var _getMine;
                    yield writePublished((p)=>void p.offered.push(mine.id));
                    if (run === generation && ((_getMine = getMine()) === null || _getMine === void 0 ? void 0 : _getMine.id) === mine.id) ask(mine.id);
                }
                return;
            }
            if (published2.accounts[mine.id].f !== fingerprint(mine.data)) yield publishProfile(mine.id, mine.data);
            else if ((_published2_accounts_mine_id_o = published2.accounts[mine.id].o) === null || _published2_accounts_mine_id_o === void 0 ? void 0 : _published2_accounts_mine_id_o.length) yield deleteLeftovers(mine.id);
        })();
    }
    function deleteMessages(myId2, ids) {
        return _async_to_generator(function*() {
            var left = [];
            for (var id of ids){
                if (!signedInAs(myId2)) {
                    left.push(id);
                    continue;
                }
                try {
                    yield http().del({
                        url: "".concat(MESSAGES_URL, "/").concat(id),
                        oldFormErrors: true
                    });
                } catch (err) {
                    if ((err === null || err === void 0 ? void 0 : err.status) !== 404) left.push(id);
                }
            }
            return left;
        })();
    }
    function deleteLeftovers(myId2) {
        return _async_to_generator(function*() {
            var _accounts_myId2;
            var _accounts_myId2_o;
            var ids = (_accounts_myId2_o = (_accounts_myId2 = (yield readPublished()).accounts[myId2]) === null || _accounts_myId2 === void 0 ? void 0 : _accounts_myId2.o) !== null && _accounts_myId2_o !== void 0 ? _accounts_myId2_o : [];
            var left = new Set((yield deleteMessages(myId2, ids)));
            yield writePublished((p)=>{
                var entry = p.accounts[myId2];
                if (!(entry === null || entry === void 0 ? void 0 : entry.o)) return;
                var still = entry.o.filter((id)=>!ids.includes(id) || left.has(id));
                if (still.length) entry.o = still;
                else delete entry.o;
            });
        })();
    }
    function takeNotMemberWarning() {
        return _async_to_generator(function*() {
            var published2 = yield readPublished();
            if (published2.notMemberWarned) return false;
            yield writePublished((p)=>void (p.notMemberWarned = true));
            return true;
        })();
    }
    function publishProfile(myId2, data) {
        return _async_to_generator(function*() {
            var _entryOf;
            clearTimeout(retryTimer);
            retryTimer = void 0;
            retryAt = 0;
            if (!SNOWFLAKE.test(myId2) || !signedInAs(myId2)) return "failed";
            if ((yield readPublished()).accounts[myId2] === void 0) yield writePublished((p)=>{
                var _a;
                var _myId2;
                return void ((_myId2 = (_a = p.accounts)[myId2]) !== null && _myId2 !== void 0 ? _myId2 : _a[myId2] = {
                    f: ""
                });
            });
            if (!isInProfilesServer()) return "not-member";
            var run = generation;
            var record = (yield readPublished()).accounts[myId2];
            var _record_o;
            var previous = new Set([
                (_entryOf = entryOf(cache, myId2)) === null || _entryOf === void 0 ? void 0 : _entryOf.m,
                record === null || record === void 0 ? void 0 : record.m,
                ...(_record_o = record === null || record === void 0 ? void 0 : record.o) !== null && _record_o !== void 0 ? _record_o : []
            ].filter((id)=>isMessageId(id)));
            var wasShared = !!(record === null || record === void 0 ? void 0 : record.f) && record.f !== fingerprint(null);
            var posted;
            var withoutSomePictures = false;
            try {
                if (data) {
                    var { content, pictures, fits } = writeProfileMessage(data);
                    if (!fits) return "too-long";
                    var attachments = [];
                    var failed = [];
                    for (var picture of pictures){
                        try {
                            attachments.push(_object_spread({
                                id: String(attachments.length)
                            }, (yield upload(picture))));
                        } catch (err) {
                            logger.warn("Couldn't upload the ".concat(picture.key, " to share it"), err);
                            failed.push(picture.key);
                        }
                    }
                    withoutSomePictures = failed.length > 0;
                    if (!signedInAs(myId2)) return "failed";
                    var res = yield http().post({
                        url: MESSAGES_URL,
                        body: {
                            content: withoutPictures(content, failed),
                            flags: MESSAGE_FLAGS,
                            allowed_mentions: {
                                parse: []
                            },
                            attachments
                        },
                        oldFormErrors: true
                    });
                    var message = res === null || res === void 0 ? void 0 : res.body;
                    if (message === null || message === void 0 ? void 0 : message.id) {
                        var _message_author;
                        posted = String(message.id);
                        takeMessage(_object_spread_props(_object_spread({}, message), {
                            author: {
                                id: typeof ((_message_author = message.author) === null || _message_author === void 0 ? void 0 : _message_author.id) === "string" ? message.author.id : myId2
                            }
                        }));
                    }
                } else if (Object.prototype.hasOwnProperty.call(cache.profiles, myId2)) {
                    delete cache.profiles[myId2];
                }
                var left = yield deleteMessages(myId2, [
                    ...previous
                ].filter((id)=>id !== posted));
                if (!data && (previous.size || wasShared) && signedInAs(myId2)) {
                    try {
                        var res1 = yield http().post({
                            url: MESSAGES_URL,
                            body: {
                                content: EMPTY_PROFILE_MESSAGE,
                                flags: MESSAGE_FLAGS,
                                allowed_mentions: {
                                    parse: []
                                },
                                attachments: []
                            },
                            oldFormErrors: true
                        });
                        var message1 = res1 === null || res1 === void 0 ? void 0 : res1.body;
                        if ((message1 === null || message1 === void 0 ? void 0 : message1.id) && isMessageId(String(message1.id))) {
                            posted = String(message1.id);
                            takeMessage(_object_spread_props(_object_spread({}, message1), {
                                id: posted,
                                author: {
                                    id: myId2
                                }
                            }));
                        }
                    } catch (err) {
                        if (left.length) throw err;
                    }
                }
                if (run === generation) {
                    onChange([
                        myId2
                    ]);
                    saveCacheSoon();
                }
                if (!data && left.length && !posted) {
                    logger.warn("Couldn't take the shared profile back yet");
                    return "failed";
                }
                yield writePublished((p)=>void (p.accounts[myId2] = _object_spread({
                        f: fingerprint(data),
                        m: posted
                    }, left.length ? {
                        o: left
                    } : {})));
                return withoutSomePictures ? "published-without-pictures" : "published";
            } catch (err) {
                var _err_body;
                var wait = Number(err === null || err === void 0 ? void 0 : (_err_body = err.body) === null || _err_body === void 0 ? void 0 : _err_body.retry_after);
                if ((err === null || err === void 0 ? void 0 : err.status) === 429 && Number.isFinite(wait)) {
                    var delay = (Math.max(0, wait) + 2) * 1e3;
                    retryAt = Date.now() + delay;
                    retryTimer = setTimeout(()=>{
                        if (run === generation && signedInAs(myId2)) publishProfile(myId2, data).catch((e)=>logger.warn("Couldn't share the profile", e));
                    }, delay);
                    return "later";
                }
                logger.error("Couldn't share the profile", err);
                return "failed";
            }
        })();
    }
    var PROFILES_GUILD_ID, PROFILES_CHANNEL_ID, PROFILES_INVITE_CODE, PROFILES_INVITE, FULL_SYNC_EVERY, SYNC_EVERY, PASSIVE_SPREAD, PAGE_DELAY, MAX_PAGES, UPLOAD_TIMEOUT, MESSAGE_FLAGS, MESSAGES_URL, emptyCache, cache, onChange, logger, generation, unsubscribes, syncTimer, firstSyncTimer, syncing, retryTimer, retryAt, pendingTimer, passiveTimer, askedFor, getMine, offer, cacheBackend, publishedBackend, cacheStore, publishedStore, cacheWrite, cacheWriteTimer, CACHE_WRITE_DELAY, published, publishedWrite, readPublished, isInProfilesServer, signedInAs, entryOf, getSharedProfile, hasSharedProfiles, sharedProfileIds, sharingRetryAt, takenLive, droppedLive, DISCORD_EPOCH, DAY, isMessageId, sleep, isEmptyRecord, connectedAt;
    var init_sharing = __esm({
        "src/plugins/customProfile/sharing.ts" () {
            init_libs();
            init_common();
            init_hooks();
            init_sharingFormat();
            PROFILES_GUILD_ID = "1543323763695820942";
            PROFILES_CHANNEL_ID = "1575191153672986694";
            PROFILES_INVITE_CODE = "endcord";
            PROFILES_INVITE = "https://discord.gg/".concat(PROFILES_INVITE_CODE);
            FULL_SYNC_EVERY = 12 * 60 * 60 * 1e3;
            SYNC_EVERY = 10 * 60 * 1e3;
            PASSIVE_SPREAD = 3e3;
            PAGE_DELAY = 500;
            MAX_PAGES = 1e3;
            UPLOAD_TIMEOUT = 6e4;
            MESSAGE_FLAGS = 1 << 2 | 1 << 12;
            MESSAGES_URL = "/channels/".concat(PROFILES_CHANNEL_ID, "/messages");
            emptyCache = ()=>({
                    channel: PROFILES_CHANNEL_ID,
                    newest: null,
                    fullAt: 0,
                    profiles: {}
                });
            cache = emptyCache();
            onChange = ()=>{};
            logger = console;
            generation = 0;
            unsubscribes = [];
            retryAt = 0;
            askedFor = null;
            getMine = ()=>null;
            cacheStore = ()=>cacheBackend !== null && cacheBackend !== void 0 ? cacheBackend : cacheBackend = createMMKVBackend("SYCORD_CUSTOM_PROFILE_SHARED", {});
            publishedStore = ()=>publishedBackend !== null && publishedBackend !== void 0 ? publishedBackend : publishedBackend = createMMKVBackend("SYCORD_CUSTOM_PROFILE_PUBLISHED", {
                    accounts: {}
                });
            cacheWrite = Promise.resolve();
            CACHE_WRITE_DELAY = 5e3;
            publishedWrite = Promise.resolve();
            readPublished = ()=>published !== null && published !== void 0 ? published : published = Promise.resolve().then(()=>publishedStore().get()).then(parsePublished, ()=>parsePublished(null));
            isInProfilesServer = ()=>{
                var _getStore_getGuild, _getStore;
                return !!((_getStore = getStore("GuildStore")) === null || _getStore === void 0 ? void 0 : (_getStore_getGuild = _getStore.getGuild) === null || _getStore_getGuild === void 0 ? void 0 : _getStore_getGuild.call(_getStore, PROFILES_GUILD_ID));
            };
            signedInAs = (userId)=>{
                var _getStore_getId, _getStore;
                return ((_getStore = getStore("AuthenticationStore")) === null || _getStore === void 0 ? void 0 : (_getStore_getId = _getStore.getId) === null || _getStore_getId === void 0 ? void 0 : _getStore_getId.call(_getStore)) === userId;
            };
            entryOf = (target, userId)=>Object.prototype.hasOwnProperty.call(target.profiles, userId) ? target.profiles[userId] : void 0;
            getSharedProfile = (userId)=>{
                var _entryOf;
                var data = userId ? (_entryOf = entryOf(cache, userId)) === null || _entryOf === void 0 ? void 0 : _entryOf.d : void 0;
                return data && !isEmptyProfile(data) ? data : null;
            };
            hasSharedProfiles = ()=>Object.keys(cache.profiles).length > 0;
            sharedProfileIds = ()=>Object.keys(cache.profiles);
            sharingRetryAt = ()=>retryAt;
            takenLive = null;
            droppedLive = null;
            DISCORD_EPOCH = 14200704e5;
            DAY = 24 * 60 * 60 * 1e3;
            isMessageId = function(id) {
                var now = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Date.now();
                return typeof id === "string" && /^[1-9]\d{14,19}$/.test(id) && Number(id) / 4194304 + DISCORD_EPOCH <= now + DAY;
            };
            sleep = (ms)=>new Promise((resolve)=>setTimeout(resolve, ms));
            isEmptyRecord = (value)=>!!value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0;
            connectedAt = 0;
        }
    });
    // src/plugins/customProfile/store.ts
    function setChangeHandler(handler) {
        onChange2 = handler;
    }
    function syncFromStorage() {
        var _saved_accounts;
        accounts = plain((_saved_accounts = saved.accounts) !== null && _saved_accounts !== void 0 ? _saved_accounts : {});
        var _saved_enabled;
        enabled = plain((_saved_enabled = saved.enabled) !== null && _saved_enabled !== void 0 ? _saved_enabled : {});
        version++;
    }
    function setSharedProfiles(resolver) {
        sharedProfileOf = resolver;
    }
    function bumpDataVersion() {
        version++;
    }
    function getProfileDataFor(userId) {
        if (!userId) return null;
        if (enabled[userId]) {
            var data = accounts[userId];
            return hasAnyCustomData(data) ? data : null;
        }
        if (userId === myId()) return null;
        return sharedProfileOf(userId);
    }
    function currentSharable() {
        var id = myId();
        if (!id) return null;
        return {
            id,
            data: enabled[id] && hasAnyCustomData(accounts[id]) ? plain(accounts[id]) : null
        };
    }
    function saveAccount(id, data) {
        var _saved_accounts;
        saved.accounts = _object_spread_props(_object_spread({}, plain((_saved_accounts = saved.accounts) !== null && _saved_accounts !== void 0 ? _saved_accounts : {})), {
            [id]: plain(data)
        });
        var _saved_enabled;
        saved.enabled = _object_spread_props(_object_spread({}, plain((_saved_enabled = saved.enabled) !== null && _saved_enabled !== void 0 ? _saved_enabled : {})), {
            [id]: true
        });
        syncFromStorage();
        onChange2();
    }
    function resetAccount(id) {
        var _saved_accounts;
        var nextAccounts = plain((_saved_accounts = saved.accounts) !== null && _saved_accounts !== void 0 ? _saved_accounts : {});
        var _saved_enabled;
        var nextEnabled = plain((_saved_enabled = saved.enabled) !== null && _saved_enabled !== void 0 ? _saved_enabled : {});
        delete nextAccounts[id];
        delete nextEnabled[id];
        saved.accounts = nextAccounts;
        saved.enabled = nextEnabled;
        syncFromStorage();
        onChange2();
    }
    function repair() {
        syncFromStorage();
        onChange2();
    }
    function setPresets(id, list) {
        var _saved_presets;
        saved.presets = _object_spread_props(_object_spread({}, plain((_saved_presets = saved.presets) !== null && _saved_presets !== void 0 ? _saved_presets : {})), {
            [id]: plain(list)
        });
    }
    function saveLayout2(id, layout2) {
        var _saved_layouts;
        saved.layouts = _object_spread_props(_object_spread({}, plain((_saved_layouts = saved.layouts) !== null && _saved_layouts !== void 0 ? _saved_layouts : {})), {
            [id]: plain(layout2)
        });
    }
    var saved, loadSaved, plain, accounts, enabled, version, onChange2, dataVersion, myId, sharedProfileOf, isSavedHere, accountData, presetsOf, layoutOf;
    var init_store = __esm({
        "src/plugins/customProfile/store.ts" () {
            init_libs();
            init_common();
            init_data();
            saved = wrapSync(createStorage(createMMKVBackend("SYCORD_CUSTOM_PROFILE", {
                accounts: {},
                enabled: {},
                presets: {},
                layouts: {}
            })));
            loadSaved = ()=>awaitStorage(saved);
            plain = (value)=>JSON.parse(JSON.stringify(value !== null && value !== void 0 ? value : {}));
            accounts = {};
            enabled = {};
            version = 0;
            onChange2 = ()=>{};
            dataVersion = ()=>version;
            myId = ()=>{
                var _getStore_getId, _getStore;
                var _getStore_getId1;
                return (_getStore_getId1 = (_getStore = getStore("AuthenticationStore")) === null || _getStore === void 0 ? void 0 : (_getStore_getId = _getStore.getId) === null || _getStore_getId === void 0 ? void 0 : _getStore_getId.call(_getStore)) !== null && _getStore_getId1 !== void 0 ? _getStore_getId1 : void 0;
            };
            sharedProfileOf = ()=>null;
            isSavedHere = (userId)=>!!userId && !!enabled[userId];
            accountData = (id)=>{
                var _accounts_id;
                return plain((_accounts_id = accounts[id]) !== null && _accounts_id !== void 0 ? _accounts_id : {});
            };
            presetsOf = (id)=>{
                var _saved_presets;
                var _saved_presets_id;
                return plain((_saved_presets_id = (_saved_presets = saved.presets) === null || _saved_presets === void 0 ? void 0 : _saved_presets[id]) !== null && _saved_presets_id !== void 0 ? _saved_presets_id : []);
            };
            layoutOf = (id)=>{
                var _saved_layouts;
                return id && plain((_saved_layouts = saved.layouts) === null || _saved_layouts === void 0 ? void 0 : _saved_layouts[id]) || {};
            };
        }
    });
    // src/ui/insets.ts
    function normalizeInsets(raw) {
        if (!raw || typeof raw !== "object") return NO_INSETS;
        var r = raw;
        return {
            top: edge(r.top),
            bottom: edge(r.bottom),
            left: edge(r.left),
            right: edge(r.right)
        };
    }
    function useEdgeInsets() {
        var raw;
        try {
            raw = useSafeAreaInsets();
        } catch (e) {
            return NO_INSETS;
        }
        return normalizeInsets(raw);
    }
    function bottomBarPadding(insets, gap) {
        return Math.max(gap, insets.bottom + Math.min(gap, 6));
    }
    function layoutWidth(width, fontScale) {
        var scale = Number.isFinite(fontScale) && fontScale > 0 ? fontScale : 1;
        return (Number.isFinite(width) && width > 0 ? width : 0) / scale;
    }
    var NO_INSETS, edge;
    var init_insets = __esm({
        "src/ui/insets.ts" () {
            init_libs();
            NO_INSETS = Object.freeze({
                top: 0,
                bottom: 0,
                left: 0,
                right: 0
            });
            edge = (value)=>typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
        }
    });
    // src/plugins/ui/dialogs.tsx
    function PromptAlert(param) {
        var { id, options: options2 } = param;
        var _options2_initial;
        var [value, setValue] = useState((_options2_initial = options2.initial) !== null && _options2_initial !== void 0 ? _options2_initial : "");
        var [error, setError] = useState("");
        var [busy, setBusy] = useState(false);
        var submit = ()=>{
            setBusy(true);
            Promise.resolve().then(()=>options2.onSubmit(value)).then(()=>dismissAlert(id)).catch((e)=>setError(describeError(e))).finally(()=>setBusy(false));
        };
        var _options2_confirm;
        return /* @__PURE__ */ jsx(AlertModal, {
            title: options2.title,
            content: options2.description,
            extraContent: /* @__PURE__ */ jsx(TextInput, {
                autoFocus: true,
                isClearable: !options2.multiline,
                multiline: options2.multiline,
                placeholder: options2.placeholder,
                keyboardType: options2.keyboardType,
                value,
                onChange: (v)=>{
                    setValue(v);
                    if (error) setError("");
                },
                returnKeyType: options2.multiline ? void 0 : "done",
                onSubmitEditing: options2.multiline ? void 0 : submit,
                state: error ? "error" : void 0,
                errorMessage: error || void 0
            }),
            actions: /* @__PURE__ */ jsxs(Stack, {
                children: [
                    /* @__PURE__ */ jsx(Button, {
                        loading: busy,
                        text: (_options2_confirm = options2.confirm) !== null && _options2_confirm !== void 0 ? _options2_confirm : t("Save"),
                        variant: "primary",
                        disabled: !options2.allowEmpty && !value.trim(),
                        onPress: submit
                    }),
                    /* @__PURE__ */ jsx(AlertActionButton, {
                        disabled: busy,
                        text: t("Cancel"),
                        variant: "secondary"
                    })
                ]
            })
        });
    }
    function prompt(options2) {
        var id = "sycord-prompt-".concat(++promptCount);
        openAlert(id, /* @__PURE__ */ jsx(PromptAlert, {
            id,
            options: options2
        }));
    }
    function ChooseSheet(param) {
        var { title, choices, onPick } = param;
        return /* @__PURE__ */ jsxs(ActionSheet, {
            children: [
                /* @__PURE__ */ jsx(BottomSheetTitleHeader, {
                    title
                }),
                /* @__PURE__ */ jsx(ScrollView, {
                    style: {
                        maxHeight: 520
                    },
                    children: /* @__PURE__ */ jsx(ActionSheetRow.Group, {
                        children: choices.map((c, i)=>{
                            var Icon = c.icon ? generatedIcon(c.icon) : void 0;
                            return /* @__PURE__ */ jsx(ActionSheetRow, {
                                label: c.label,
                                subLabel: c.subLabel,
                                variant: c.danger ? "danger" : void 0,
                                icon: Icon ? /* @__PURE__ */ jsx(ActionSheetRow.Icon, {
                                    IconComponent: Icon
                                }) : void 0,
                                onPress: ()=>{
                                    hideSheet(CHOOSE_SHEET);
                                    onPick(c.value);
                                }
                            }, i);
                        })
                    })
                })
            ]
        });
    }
    function choose(title, choices, onPick) {
        setTimeout(()=>showSheet(CHOOSE_SHEET, ChooseSheet, {
                title,
                choices,
                onPick
            }), 300);
    }
    function pickDate(param) {
        var { title, value, min, max, onPick } = param;
        var Sheet = findByFilePath("components_native/DatePickerActionSheet.tsx", true);
        if (!Sheet) throw new Error(t("Discord's date picker wasn't found"));
        var toDate = (date)=>date ? /* @__PURE__ */ new Date("".concat(date, "T12:00:00")) : void 0;
        var _toDate, _toDate1;
        showSheet(DATE_PICKER_SHEET, Sheet, {
            mode: "date",
            title,
            startDate: (_toDate = toDate(value)) !== null && _toDate !== void 0 ? _toDate : /* @__PURE__ */ new Date(),
            minimumDate: toDate(min),
            maximumDate: (_toDate1 = toDate(max)) !== null && _toDate1 !== void 0 ? _toDate1 : /* @__PURE__ */ new Date(),
            // A moment, or a Date, depending on the Discord
            onSubmit: (picked)=>{
                var _picked_toDate;
                var _picked_toDate1;
                var date = (_picked_toDate1 = picked === null || picked === void 0 ? void 0 : (_picked_toDate = picked.toDate) === null || _picked_toDate === void 0 ? void 0 : _picked_toDate.call(picked)) !== null && _picked_toDate1 !== void 0 ? _picked_toDate1 : new Date(picked);
                var pad = (n)=>String(n).padStart(2, "0");
                onPick("".concat(date.getFullYear(), "-").concat(pad(date.getMonth() + 1), "-").concat(pad(date.getDate())));
            }
        });
    }
    function pickColor(color, onPick) {
        var show = findByFilePath("modules/color_picker/native/showCustomColorPickerActionSheet.tsx", true);
        if (typeof show !== "function") throw new Error(t("Discord's color picker wasn't found"));
        show({
            color,
            suggestedColors: [],
            onSelect: onPick
        });
    }
    var promptCount, CHOOSE_SHEET, DATE_PICKER_SHEET;
    var init_dialogs = __esm({
        "src/plugins/ui/dialogs.tsx" () {
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_react();
            init_react_native();
            init_hooks();
            init_jsx();
            promptCount = 0;
            CHOOSE_SHEET = "sycord-choose";
            DATE_PICKER_SHEET = "sycord-date-picker";
        }
    });
    // src/plugins/customProfile/publish.ts
    var publish_exports = {};
    __export(publish_exports, {
        offerToShare: ()=>offerToShare,
        openProfilesInvite: ()=>openProfilesInvite,
        shareMyProfile: ()=>shareMyProfile
    });
    function openProfilesInvite() {
        return _async_to_generator(function*() {
            try {
                var _invite_guild, _moduleAt;
                var _ref;
                var { invite } = (_ref = yield invites.resolveInvite(PROFILES_INVITE_CODE, "Mobile Modal")) !== null && _ref !== void 0 ? _ref : {};
                if ((invite === null || invite === void 0 ? void 0 : (_invite_guild = invite.guild) === null || _invite_guild === void 0 ? void 0 : _invite_guild.id) !== PROFILES_GUILD_ID) {
                    showToast(t("The Endcord server's invite doesn't lead to it right now. Try again later."), failureIcon());
                    return;
                }
                var linking = (_moduleAt = moduleAt("lib/native/Linking.tsx")) === null || _moduleAt === void 0 ? void 0 : _moduleAt.default;
                if (typeof (linking === null || linking === void 0 ? void 0 : linking.openURL) === "function") {
                    yield linking.openURL(PROFILES_INVITE);
                    return;
                }
            } catch (err) {
                console.error("[Sycord] CustomProfile couldn't look up the Endcord server's invite", err);
                showToast(t("Couldn't open the Endcord server's invite. Try again in a moment."), failureIcon());
                return;
            }
            yield openSafeLink(PROFILES_INVITE).catch(()=>{});
        })();
    }
    function shareMyProfile(myId2, data) {
        return _async_to_generator(function*() {
            var result = yield publishProfile(myId2, data);
            if (result === "not-member") {
                if (!data || !(yield takeNotMemberWarning())) return;
                showConfirmationAlert({
                    title: t("Only you can see this profile for now"),
                    content: t("Sycord users see each other's profiles through the Endcord Discord server. Join it, and everyone using Sycord sees your profile too."),
                    confirmText: t("Join the server"),
                    cancelText: t("Not now"),
                    onConfirm: ()=>void openProfilesInvite()
                });
            } else if (result === "too-long") {
                showToast(t("Your profile is too long to share. Shorten it a little and save again."), failureIcon());
            } else if (result === "later") {
                var minutes = Math.max(1, Math.ceil((sharingRetryAt() - Date.now()) / 6e4));
                showToast(t("Saved. Other Sycord users see this change in {minutes} min.", {
                    minutes
                }), findAssetId("ClockIcon"));
            } else if (result === "published-without-pictures") {
                showToast(t("Shared without the pictures you picked: they couldn't be uploaded. Save again to try once more."), failureIcon());
            } else if (result === "failed") {
                showToast(data ? t("Couldn't share your profile with other Sycord users. It's saved, and it's shared the next time you save.") : t("Couldn't take your profile back from other Sycord users yet. It's tried again the next time Discord connects."), failureIcon());
            }
        })();
    }
    function offerToShare(myId2) {
        showConfirmationAlert({
            title: t("Share your custom profile?"),
            content: t("Sycord users now see each other's custom profiles. Yours is only on this phone so far: share it, and everyone using Sycord sees it too, without your email, phone and account creation date."),
            confirmText: t("Share it"),
            cancelText: t("Not now"),
            onConfirm: ()=>{
                var mine = currentSharable();
                if ((mine === null || mine === void 0 ? void 0 : mine.id) === myId2 && mine.data) shareMyProfile(myId2, mine.data).catch((e)=>console.error("[Sycord] CustomProfile couldn't share the profile", e));
            }
        });
    }
    var failureIcon;
    var init_publish = __esm({
        "src/plugins/customProfile/publish.ts" () {
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_externalLinks();
            init_libs();
            init_common();
            init_sharing();
            init_store();
            failureIcon = ()=>findAssetId("CircleXIcon-primary");
        }
    });
    // src/plugins/customProfile/JoinCard.tsx
    var JoinCard_exports = {};
    __export(JoinCard_exports, {
        default: ()=>JoinCard
    });
    function useInProfilesServer() {
        var guilds = getStore("GuildStore");
        return FluxUtils.useStateFromStores(guilds ? [
            guilds
        ] : [], ()=>isInProfilesServer());
    }
    function JoinCard() {
        if (useInProfilesServer()) return null;
        return /* @__PURE__ */ jsxs(Stack, {
            spacing: 8,
            children: [
                /* @__PURE__ */ jsx(Text, {
                    variant: "text-sm/medium",
                    color: "text-muted",
                    children: t("Join the Endcord server to see the profiles other Sycord users made, and to share yours with them.")
                }),
                /* @__PURE__ */ jsx(Button, {
                    text: t("Join the server"),
                    variant: "secondary",
                    onPress: ()=>void openProfilesInvite()
                })
            ]
        });
    }
    var init_JoinCard = __esm({
        "src/plugins/customProfile/JoinCard.tsx" () {
            init_libs();
            init_libs();
            init_libs();
            init_common();
            init_publish();
            init_sharing();
            init_jsx();
        }
    });
    // src/plugins/customProfile/Editor.tsx
    var Editor_exports = {};
    __export(Editor_exports, {
        EditorFooter: ()=>EditorFooter,
        ONE_ROW_WIDTH: ()=>ONE_ROW_WIDTH,
        default: ()=>CustomProfileEditor
    });
    function SectionLabel(param) {
        var { children } = param;
        var styles = useStyles();
        return /* @__PURE__ */ jsx(Text, {
            variant: "text-xs/bold",
            color: "text-muted",
            style: styles.sectionLabel,
            children
        });
    }
    function Divider() {
        return /* @__PURE__ */ jsx(View, {
            style: useStyles().divider
        });
    }
    function pickImage(maxWidth, maxHeight) {
        var picker = getNativeModule("ImagePickerManager");
        if (typeof (picker === null || picker === void 0 ? void 0 : picker.launchImageLibrary) !== "function") return Promise.reject(new Error(t("Couldn't open the photo picker")));
        return new Promise((resolve, reject)=>picker.launchImageLibrary(_object_spread_props(_object_spread({}, PICKER_DEFAULTS), {
                includeBase64: true,
                maxWidth,
                maxHeight,
                quality: 0.9
            }), (res)=>{
                var _res_assets;
                if (res === null || res === void 0 ? void 0 : res.didCancel) return resolve(void 0);
                var asset = res === null || res === void 0 ? void 0 : (_res_assets = res.assets) === null || _res_assets === void 0 ? void 0 : _res_assets[0];
                if ((res === null || res === void 0 ? void 0 : res.errorCode) || !(asset === null || asset === void 0 ? void 0 : asset.base64)) return reject(new Error((res === null || res === void 0 ? void 0 : res.errorMessage) || t("Couldn't open the photo picker")));
                resolve("data:".concat(asset.type || "image/jpeg", ";base64,").concat(asset.base64));
            }));
    }
    function ImageField(param) {
        var { label, value, onChange: onChange3, isAvatar, isBadge } = param;
        var pick = ()=>(isBadge ? pickImage(128, 128) : pickImage(isAvatar ? 512 : 1200, isAvatar ? 512 : 480)).then((uri)=>uri && onChange3(uri)).catch(toastError);
        return /* @__PURE__ */ jsxs(Stack, {
            spacing: 8,
            children: [
                /* @__PURE__ */ jsx(SectionLabel, {
                    children: label
                }),
                value ? /* @__PURE__ */ jsx(View, {
                    style: {
                        alignItems: isAvatar || isBadge ? "center" : "stretch"
                    },
                    children: /* @__PURE__ */ jsx(Image, {
                        source: {
                            uri: value
                        },
                        resizeMode: "cover",
                        resizeMethod: "resize",
                        style: isBadge ? {
                            width: 48,
                            height: 48,
                            borderRadius: 8
                        } : isAvatar ? {
                            width: 80,
                            height: 80,
                            borderRadius: 40,
                            borderWidth: 3,
                            borderColor: BRAND
                        } : {
                            width: "100%",
                            height: 100,
                            borderRadius: 8
                        }
                    })
                }) : null,
                /* @__PURE__ */ jsx(TextInput, {
                    placeholder: t("Image URL..."),
                    value: value.startsWith("data:") ? "" : value,
                    onChange: onChange3,
                    autoCapitalize: "none",
                    autoCorrect: false,
                    keyboardType: "url",
                    isClearable: true
                }),
                /* @__PURE__ */ jsxs(View, {
                    style: {
                        flexDirection: "row",
                        gap: 8
                    },
                    children: [
                        /* @__PURE__ */ jsx(Button, {
                            size: "sm",
                            variant: "secondary",
                            text: t("Choose a file"),
                            icon: findAssetId("ImageIcon"),
                            onPress: pick,
                            grow: true
                        }),
                        value ? /* @__PURE__ */ jsx(Button, {
                            size: "sm",
                            variant: "destructive",
                            text: t("Delete"),
                            icon: findAssetId("TrashIcon"),
                            onPress: ()=>onChange3(""),
                            grow: true
                        }) : null
                    ]
                })
            ]
        });
    }
    function ColorField(param) {
        var { label, value, placeholder, onChange: onChange3 } = param;
        var [text2, setText] = useState(toHex(value));
        useEffect(()=>setText(toHex(value)), [
            value
        ]);
        var hex = text2.replace("#", "");
        var valid = !text2 || text2 === "#" || /^[0-9a-f]{6}$/i.test(hex);
        return /* @__PURE__ */ jsxs(View, {
            style: {
                flexDirection: "row",
                alignItems: "center",
                gap: 10
            },
            children: [
                /* @__PURE__ */ jsx(Text, {
                    variant: "text-xs/medium",
                    color: "text-muted",
                    style: {
                        width: 56
                    },
                    children: label
                }),
                /* @__PURE__ */ jsx(Pressable, {
                    accessibilityRole: "button",
                    accessibilityLabel: t("Choose a color"),
                    onPress: ()=>{
                        try {
                            pickColor(value !== null && value !== void 0 ? value : parseInt(placeholder.slice(1, 7), 16), onChange3);
                        } catch (e) {
                            toastError(e);
                        }
                    },
                    style: {
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: toHex(value) || placeholder.split(" ")[0]
                    },
                    children: /* @__PURE__ */ jsx(Image, {
                        source: findAssetId("PencilIcon"),
                        style: {
                            width: 18,
                            height: 18,
                            tintColor: "#ffffff"
                        }
                    })
                }),
                /* @__PURE__ */ jsx(View, {
                    style: {
                        flex: 1
                    },
                    children: /* @__PURE__ */ jsx(TextInput, {
                        value: text2,
                        placeholder,
                        autoCapitalize: "none",
                        autoCorrect: false,
                        maxLength: 7,
                        isClearable: true,
                        state: valid ? void 0 : "error",
                        onChange: (v)=>{
                            setText(v);
                            var h = v.replace("#", "");
                            var n = parseInt(h, 16);
                            if (!Number.isNaN(n) && h.length === 6) onChange3(n);
                            else if (!v || v === "#") onChange3(void 0);
                        }
                    })
                })
            ]
        });
    }
    function DateField(param) {
        var { label, value, onChange: onChange3 } = param;
        var pick = ()=>{
            try {
                pickDate({
                    title: label,
                    value,
                    min: "2000-01-01",
                    onPick: onChange3
                });
            } catch (e) {
                toastError(e);
            }
        };
        return /* @__PURE__ */ jsxs(Stack, {
            spacing: 8,
            children: [
                /* @__PURE__ */ jsx(SectionLabel, {
                    children: label
                }),
                /* @__PURE__ */ jsxs(View, {
                    style: {
                        flexDirection: "row",
                        gap: 8
                    },
                    children: [
                        /* @__PURE__ */ jsx(Button, {
                            size: "md",
                            variant: "secondary",
                            text: value || t("Choose a date"),
                            icon: findAssetId("CalendarIcon"),
                            onPress: pick,
                            grow: true
                        }),
                        value ? /* @__PURE__ */ jsx(Button, {
                            size: "md",
                            variant: "destructive",
                            text: t("Delete"),
                            icon: findAssetId("TrashIcon"),
                            onPress: ()=>onChange3(void 0)
                        }) : null
                    ]
                })
            ]
        });
    }
    function PresetsBar(param) {
        var { accountId, currentData, onLoad } = param;
        var styles = useStyles();
        var [presets, setLocal] = useState(()=>presetsOf(accountId));
        useEffect(()=>setLocal(presetsOf(accountId)), [
            accountId
        ]);
        var update = (next)=>{
            setPresets(accountId, next);
            setLocal(next);
        };
        var savePreset = ()=>prompt({
                title: t("Save current as preset"),
                placeholder: t("Preset name..."),
                confirm: t("Save preset"),
                onSubmit: (name)=>update([
                        ...presets,
                        {
                            name: name.trim().slice(0, 32),
                            data: _object_spread({}, currentData)
                        }
                    ])
            });
        return /* @__PURE__ */ jsxs(ScrollView, {
            horizontal: true,
            showsHorizontalScrollIndicator: false,
            contentContainerStyle: {
                gap: 6,
                alignItems: "center"
            },
            children: [
                !presets.length && /* @__PURE__ */ jsx(Text, {
                    variant: "text-xs/medium",
                    color: "text-muted",
                    children: t("No saved presets")
                }),
                presets.map((p, i)=>/* @__PURE__ */ jsxs(View, {
                        style: [
                            styles.pill,
                            {
                                paddingRight: 6
                            }
                        ],
                        children: [
                            /* @__PURE__ */ jsxs(Pressable, {
                                onPress: ()=>onLoad(_object_spread({}, p.data)),
                                accessibilityHint: t("Click to load"),
                                style: {
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 5
                                },
                                children: [
                                    /* @__PURE__ */ jsx(Image, {
                                        source: findAssetId("BookmarkIcon"),
                                        style: {
                                            width: 13,
                                            height: 13,
                                            tintColor: semanticColorOf("ICON_DEFAULT", "INTERACTIVE_ICON_DEFAULT")
                                        }
                                    }),
                                    /* @__PURE__ */ jsx(Text, {
                                        variant: "text-xs/semibold",
                                        color: "text-default",
                                        children: p.name
                                    })
                                ]
                            }),
                            /* @__PURE__ */ jsx(Pressable, {
                                onPress: ()=>update(presets.filter((_, j)=>j !== i)),
                                accessibilityLabel: t("Delete preset"),
                                hitSlop: 8,
                                style: {
                                    paddingHorizontal: 4
                                },
                                children: /* @__PURE__ */ jsx(Text, {
                                    variant: "text-xs/bold",
                                    color: "text-muted",
                                    children: "\u2715"
                                })
                            })
                        ]
                    }, "".concat(i, "-").concat(p.name))),
                /* @__PURE__ */ jsx(Pill, {
                    label: "+ ".concat(t("Save preset")),
                    active: false,
                    onPress: savePreset
                })
            ]
        });
    }
    function useShopCollectibles() {
        var store2 = getStore("CollectiblesCategoryStore");
        var fetchedAt = FluxUtils.useStateFromStores(store2 ? [
            store2
        ] : [], ()=>store2 === null || store2 === void 0 ? void 0 : store2.lastSuccessfulFetch);
        var fetchError = FluxUtils.useStateFromStores(store2 ? [
            store2
        ] : [], ()=>store2 === null || store2 === void 0 ? void 0 : store2.lastErrorTimestamp);
        var [failed, setFailed] = useState(false);
        var [openedAt] = useState(Date.now);
        useEffect(()=>{
            var _findByProps;
            if (!store2) return void setFailed(true);
            if (store2.lastSuccessfulFetch || store2.isFetchingCategories) return;
            var fetchCategories = (_findByProps = findByProps("fetchCollectiblesCategories")) === null || _findByProps === void 0 ? void 0 : _findByProps.fetchCollectiblesCategories;
            if (typeof fetchCategories !== "function") return void setFailed(true);
            Promise.resolve().then(()=>fetchCategories({})).catch(()=>setFailed(true));
        }, []);
        var byType = useMemo(()=>{
            var lists = {
                0: [],
                1: [],
                2: [],
                3: []
            };
            var seen = /* @__PURE__ */ new Set();
            var products = store2 === null || store2 === void 0 ? void 0 : store2.products;
            var all = products instanceof Map ? [
                ...products.values()
            ] : Object.values(products !== null && products !== void 0 ? products : {});
            for (var product of all){
                var _product_items;
                var item = (product === null || product === void 0 ? void 0 : (_product_items = product.items) === null || _product_items === void 0 ? void 0 : _product_items.length) === 1 ? product.items[0] : null;
                if (!item || !Object.prototype.hasOwnProperty.call(lists, item.type) || typeof product.skuId !== "string" || seen.has(product.skuId)) continue;
                seen.add(product.skuId);
                lists[item.type].push({
                    skuId: product.skuId,
                    name: typeof product.name === "string" ? product.name : product.skuId,
                    item
                });
            }
            return lists;
        }, [
            fetchedAt
        ]);
        var gaveUp = failed || !fetchedAt && fetchError >= openedAt;
        return {
            byType: fetchedAt || gaveUp ? byType : EMPTY_SHOP,
            loading: !fetchedAt && !gaveUp,
            failed: gaveUp
        };
    }
    function ShopSection(param) {
        var { label, items, tile, selected, fit, named, onPick, onNone } = param;
        var styles = useStyles();
        return /* @__PURE__ */ jsxs(Stack, {
            spacing: 10,
            children: [
                /* @__PURE__ */ jsx(SectionLabel, {
                    children: label
                }),
                /* @__PURE__ */ jsx(View, {
                    style: styles.wrap,
                    children: /* @__PURE__ */ jsx(Pill, {
                        label: t("None"),
                        active: !selected,
                        onPress: onNone
                    })
                }),
                /* @__PURE__ */ jsx(ShopGrid, {
                    items,
                    tile,
                    selected,
                    fit,
                    named,
                    onPick
                })
            ]
        });
    }
    function frameThumbnail(frame) {
        var _frame_item;
        var layers = Array.isArray((_frame_item = frame.item) === null || _frame_item === void 0 ? void 0 : _frame_item.layers) ? frame.item.layers.filter((layer2)=>layer2 === null || layer2 === void 0 ? void 0 : layer2.id) : [];
        var placed = (anchor)=>layers.find((layer2)=>layer2.type === "staple" && layer2.anchor === anchor);
        var _placed, _ref, _ref1;
        var layer = (_ref1 = (_ref = (_placed = placed("top")) !== null && _placed !== void 0 ? _placed : placed("bottom")) !== null && _ref !== void 0 ? _ref : layers.find((l)=>l.type === "staple")) !== null && _ref1 !== void 0 ? _ref1 : layers[0];
        return layer ? "https://cdn.discordapp.com/media/v1/collectibles-shop/".concat(frame.skuId, "/").concat(layer.id, "/static") : void 0;
    }
    function useAccounts() {
        return useMemo(()=>{
            var _getStore_getCurrentUser, _getStore;
            try {
                var _getStore_getUsers, _getStore1;
                var users = (_getStore1 = getStore("MultiAccountStore")) === null || _getStore1 === void 0 ? void 0 : (_getStore_getUsers = _getStore1.getUsers) === null || _getStore_getUsers === void 0 ? void 0 : _getStore_getUsers.call(_getStore1);
                if (Array.isArray(users) && users.length) return users;
            } catch (e) {
                console.error("[Sycord] CustomProfile couldn't list the accounts", e);
            }
            var me = (_getStore = getStore("UserStore")) === null || _getStore === void 0 ? void 0 : (_getStore_getCurrentUser = _getStore.getCurrentUser) === null || _getStore_getCurrentUser === void 0 ? void 0 : _getStore_getCurrentUser.call(_getStore);
            return me ? [
                me
            ] : [];
        }, []);
    }
    function CustomProfileEditor(param) {
        var { onClose } = param;
        var _data_nameplate;
        var _myId;
        var me = (_myId = myId()) !== null && _myId !== void 0 ? _myId : "";
        var accounts2 = useAccounts();
        var [accountId, setAccountId] = useState(me);
        var [data, setData] = useState(()=>accountData(me));
        var [saving, setSaving] = useState(false);
        var [stage, setStage] = useState(0);
        useEffect(()=>{
            if (stage >= LAST_STAGE) return;
            var timer = setTimeout(()=>startTransition(()=>setStage((s)=>s + 1)), stage ? 16 : 50);
            return ()=>clearTimeout(timer);
        }, [
            stage
        ]);
        useEffect(()=>setData(accountData(accountId)), [
            accountId
        ]);
        var set = useCallback((key, val)=>setData((d)=>_object_spread_props(_object_spread({}, d), {
                    [key]: val
                })), []);
        var account = accounts2.find((a)=>(a === null || a === void 0 ? void 0 : a.id) === accountId);
        var accountAvatar = useMemo(()=>account && avatarOf(account), [
            account
        ]);
        var shop = useShopCollectibles();
        var previewName = data.globalName || (account === null || account === void 0 ? void 0 : account.globalName) || (account === null || account === void 0 ? void 0 : account.username) || "Sycord";
        var save = ()=>{
            try {
                setSaving(true);
                var id = accountId || me;
                if (!id) throw new Error("No account is logged in");
                saveAccount(id, _object_spread({}, data));
                showToast(t("Profile Saved"), findAssetId("CheckmarkLargeIcon"));
                var mine = currentSharable();
                if ((mine === null || mine === void 0 ? void 0 : mine.id) === id) shareMyProfile(id, mine.data).catch((e)=>console.error("[Sycord] CustomProfile couldn't share the profile", e));
            } catch (e) {
                toastError(e);
            } finally{
                setSaving(false);
                onClose();
            }
        };
        var reset = ()=>{
            try {
                var id = accountId || me;
                resetAccount(id);
                showToast(t("Profile Reset"), findAssetId("CheckmarkLargeIcon"));
                if (id && id === myId()) shareMyProfile(id, null).catch((e)=>console.error("[Sycord] CustomProfile couldn't take the profile back", e));
            } catch (e) {
                toastError(e);
            } finally{
                onClose();
            }
        };
        var runRepair = ()=>{
            try {
                repair();
            } catch (e) {
                console.error("[Sycord] CustomProfile repair failed", e);
            }
            onClose();
        };
        var _data_username, _data_globalName, _data_badgeImage, _data_badgeLabel, _data_avatar, _data_appTag, _data_nitro, _data_banner, _data_bio, _data_pronouns, _data_createdAt, _data_email, _data_phone, _data_nitroLevel, _data_nitroSince;
        return /* @__PURE__ */ jsxs(View, {
            style: {
                flex: 1
            },
            children: [
                /* @__PURE__ */ jsx(ScrollView, {
                    style: {
                        flex: 1
                    },
                    contentContainerStyle: {
                        paddingHorizontal: 12,
                        paddingVertical: 16
                    },
                    keyboardShouldPersistTaps: "handled",
                    children: /* @__PURE__ */ jsxs(Stack, {
                        spacing: 18,
                        children: [
                            accounts2.length > 1 && /* @__PURE__ */ jsx(TableRowGroup, {
                                title: t("Select Account"),
                                children: /* @__PURE__ */ jsx(TableRow, {
                                    label: (account === null || account === void 0 ? void 0 : account.globalName) || (account === null || account === void 0 ? void 0 : account.username) || t("Select Account"),
                                    icon: accountAvatar ? /* @__PURE__ */ jsx(Image, {
                                        source: {
                                            uri: accountAvatar
                                        },
                                        style: {
                                            width: 24,
                                            height: 24,
                                            borderRadius: 12
                                        }
                                    }) : void 0,
                                    arrow: true,
                                    onPress: ()=>choose(t("Select Account"), accounts2.map((a)=>({
                                                label: a.globalName || a.username,
                                                value: a.id
                                            })), setAccountId)
                                })
                            }),
                            /* @__PURE__ */ jsx(PresetsBar, {
                                accountId,
                                currentData: data,
                                onLoad: setData
                            }),
                            /* @__PURE__ */ jsx(TextInput, {
                                label: t("Username"),
                                value: (_data_username = data.username) !== null && _data_username !== void 0 ? _data_username : "",
                                placeholder: "my_username_00",
                                autoCapitalize: "none",
                                autoCorrect: false,
                                onChange: (v)=>set("username", v)
                            }),
                            /* @__PURE__ */ jsx(TextInput, {
                                label: t("Display name"),
                                value: (_data_globalName = data.globalName) !== null && _data_globalName !== void 0 ? _data_globalName : "",
                                placeholder: t("My Name"),
                                onChange: (v)=>set("globalName", v)
                            }),
                            /* @__PURE__ */ jsx(ImageField, {
                                label: t("Custom picture badge (link or file)"),
                                value: (_data_badgeImage = data.badgeImage) !== null && _data_badgeImage !== void 0 ? _data_badgeImage : "",
                                onChange: (v)=>set("badgeImage", v || void 0),
                                isBadge: true
                            }),
                            /* @__PURE__ */ jsx(TextInput, {
                                label: t("Picture badge name"),
                                value: (_data_badgeLabel = data.badgeLabel) !== null && _data_badgeLabel !== void 0 ? _data_badgeLabel : "",
                                placeholder: t("Custom badge"),
                                onChange: (v)=>set("badgeLabel", v.slice(0, 30) || void 0)
                            }),
                            /* @__PURE__ */ jsx(ImageField, {
                                label: t("Profile picture"),
                                value: (_data_avatar = data.avatar) !== null && _data_avatar !== void 0 ? _data_avatar : "",
                                onChange: (v)=>set("avatar", v),
                                isAvatar: true
                            }),
                            /* @__PURE__ */ jsx(TableRowGroup, {
                                title: t("Tags"),
                                children: /* @__PURE__ */ jsx(TableSwitchRow, {
                                    label: t("Show APP tag"),
                                    subLabel: t("An APP tag next to your name in the chat and on your profile. Press Save for it to show"),
                                    value: (_data_appTag = data.appTag) !== null && _data_appTag !== void 0 ? _data_appTag : false,
                                    onValueChange: (v)=>set("appTag", v)
                                })
                            }),
                            /* @__PURE__ */ jsx(TableRowGroup, {
                                title: t("Nitro"),
                                children: /* @__PURE__ */ jsx(TableSwitchRow, {
                                    label: t("Simulate Nitro"),
                                    subLabel: t("Enables gradient profile color"),
                                    value: (_data_nitro = data.nitro) !== null && _data_nitro !== void 0 ? _data_nitro : false,
                                    onValueChange: (v)=>set("nitro", v)
                                })
                            }),
                            stage >= 1 && /* @__PURE__ */ jsxs(Fragment, {
                                children: [
                                    /* @__PURE__ */ jsx(ImageField, {
                                        label: t("Banner"),
                                        value: (_data_banner = data.banner) !== null && _data_banner !== void 0 ? _data_banner : "",
                                        onChange: (v)=>set("banner", v)
                                    }),
                                    /* @__PURE__ */ jsx(Divider, {}),
                                    /* @__PURE__ */ jsx(TextInput, {
                                        label: t("Bio"),
                                        value: (_data_bio = data.bio) !== null && _data_bio !== void 0 ? _data_bio : "",
                                        placeholder: t("My description..."),
                                        multiline: true,
                                        onChange: (v)=>set("bio", v)
                                    }),
                                    /* @__PURE__ */ jsx(TextInput, {
                                        label: t("Pronouns"),
                                        value: (_data_pronouns = data.pronouns) !== null && _data_pronouns !== void 0 ? _data_pronouns : "",
                                        placeholder: t("he/him"),
                                        onChange: (v)=>set("pronouns", v)
                                    }),
                                    /* @__PURE__ */ jsxs(Stack, {
                                        spacing: 8,
                                        children: [
                                            /* @__PURE__ */ jsx(SectionLabel, {
                                                children: t("Profile color (Nitro \u2014 gradient possible)")
                                            }),
                                            /* @__PURE__ */ jsx(ColorField, {
                                                label: t("Color 1"),
                                                value: data.accentColor,
                                                placeholder: "#5865f2",
                                                onChange: (v)=>set("accentColor", v)
                                            }),
                                            /* @__PURE__ */ jsx(ColorField, {
                                                label: t("Color 2"),
                                                value: data.accentColor2,
                                                placeholder: "#eb459e (".concat(t("optional"), ")"),
                                                onChange: (v)=>set("accentColor2", v)
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */ jsx(DateField, {
                                        label: t("Account creation date"),
                                        value: (_data_createdAt = data.createdAt) !== null && _data_createdAt !== void 0 ? _data_createdAt : "",
                                        onChange: (v)=>set("createdAt", v)
                                    }),
                                    /* @__PURE__ */ jsx(TextInput, {
                                        label: t("Email address (local display)"),
                                        value: (_data_email = data.email) !== null && _data_email !== void 0 ? _data_email : "",
                                        placeholder: t("exemple@mail.com"),
                                        keyboardType: "email-address",
                                        autoCapitalize: "none",
                                        onChange: (v)=>set("email", v)
                                    }),
                                    /* @__PURE__ */ jsx(TextInput, {
                                        label: t("Phone (local display)"),
                                        value: (_data_phone = data.phone) !== null && _data_phone !== void 0 ? _data_phone : "",
                                        placeholder: "+33 6 00 00 00 00",
                                        keyboardType: "phone-pad",
                                        onChange: (v)=>set("phone", v)
                                    }),
                                    /* @__PURE__ */ jsx(Divider, {})
                                ]
                            }),
                            stage >= 2 ? /* @__PURE__ */ jsx(BadgePicker, {
                                badgeFlags: data.badgeFlags,
                                nitroLevel: data.nitroLevel,
                                boostMonths: data.boostMonths,
                                customBadgeIds: data.customBadgeIds,
                                tieredBadges: data.tieredBadges,
                                oldName: data.oldName,
                                set
                            }) : /* @__PURE__ */ jsx(ActivityIndicator, {
                                style: {
                                    marginVertical: 24
                                }
                            }),
                            stage >= 2 ? /* @__PURE__ */ jsx(BadgeOrder, {
                                badgeFlags: data.badgeFlags,
                                nitroLevel: data.nitroLevel,
                                boostMonths: data.boostMonths,
                                customBadgeIds: data.customBadgeIds,
                                tieredBadges: data.tieredBadges,
                                oldName: data.oldName,
                                badgeImage: data.badgeImage,
                                badgeLabel: data.badgeLabel,
                                badgeOrder: data.badgeOrder,
                                set
                            }) : null,
                            stage >= 2 && ((_data_nitroLevel = data.nitroLevel) !== null && _data_nitroLevel !== void 0 ? _data_nitroLevel : -1) >= 0 && /* @__PURE__ */ jsx(DateField, {
                                label: t("Nitro date"),
                                value: (_data_nitroSince = data.nitroSince) !== null && _data_nitroSince !== void 0 ? _data_nitroSince : "",
                                onChange: (v)=>set("nitroSince", v || void 0)
                            }),
                            stage >= 3 && /* @__PURE__ */ jsxs(Fragment, {
                                children: [
                                    /* @__PURE__ */ jsx(Divider, {}),
                                    /* @__PURE__ */ jsx(DecorationPicker, {
                                        selected: data.decorationAsset,
                                        shop: shop.byType[CollectibleType.AVATAR_DECORATION],
                                        set
                                    })
                                ]
                            }),
                            stage >= 4 && /* @__PURE__ */ jsxs(Fragment, {
                                children: [
                                    /* @__PURE__ */ jsx(Divider, {}),
                                    /* @__PURE__ */ jsx(EffectPicker, {
                                        selected: data.profileEffectId,
                                        shop: shop.byType[CollectibleType.PROFILE_EFFECT],
                                        set
                                    })
                                ]
                            }),
                            stage >= LAST_STAGE && /* @__PURE__ */ jsxs(Fragment, {
                                children: [
                                    /* @__PURE__ */ jsx(Divider, {}),
                                    /* @__PURE__ */ jsx(FramePicker, {
                                        selected: data.profileFrameId,
                                        shop: shop.byType[CollectibleType.PROFILE_FRAME],
                                        set
                                    }),
                                    /* @__PURE__ */ jsx(Divider, {}),
                                    /* @__PURE__ */ jsx(NameplatePicker, {
                                        selected: (_data_nameplate = data.nameplate) === null || _data_nameplate === void 0 ? void 0 : _data_nameplate.skuId,
                                        shop: shop.byType[CollectibleType.NAMEPLATE],
                                        set
                                    }),
                                    shop.loading && /* @__PURE__ */ jsx(Text, {
                                        variant: "text-xs/medium",
                                        color: "text-muted",
                                        children: t("Loading the Discord shop\u2026")
                                    }),
                                    shop.failed && /* @__PURE__ */ jsx(Text, {
                                        variant: "text-xs/medium",
                                        color: "text-muted",
                                        children: t("Couldn't load the Discord shop. Close this window and try again.")
                                    }),
                                    /* @__PURE__ */ jsx(Divider, {}),
                                    /* @__PURE__ */ jsx(NameStylePicker, {
                                        value: data.displayNameStyles,
                                        previewName,
                                        set
                                    })
                                ]
                            }),
                            /* @__PURE__ */ jsx(Text, {
                                variant: "text-xs/medium",
                                color: "text-muted",
                                children: t("Visual and local modifications only \u2014 persistent between restarts.")
                            }),
                            /* @__PURE__ */ jsx(Text, {
                                variant: "text-xs/medium",
                                color: "text-muted",
                                children: t("Sycord users in the Endcord server see this profile too, without your email, phone and account creation date. Clear it before you edit your real profile, so it doesn't end up there.")
                            }),
                            /* @__PURE__ */ jsx(JoinCard, {})
                        ]
                    })
                }),
                /* @__PURE__ */ jsx(EditorFooter, {
                    saving,
                    onCancel: onClose,
                    onReset: reset,
                    onRepair: runRepair,
                    onSave: save
                })
            ]
        });
    }
    function EditorFooter(param) {
        var { saving, onCancel, onReset, onRepair, onSave } = param;
        var styles = useStyles();
        var insets = useEdgeInsets();
        var { width, fontScale } = useWindowDimensions();
        var oneRow = layoutWidth(width - insets.left - insets.right, fontScale) >= ONE_ROW_WIDTH;
        var room = {
            paddingBottom: bottomBarPadding(insets, 10),
            paddingLeft: 12 + insets.left,
            paddingRight: 12 + insets.right
        };
        var others = /* @__PURE__ */ jsxs(Fragment, {
            children: [
                /* @__PURE__ */ jsx(Button, {
                    size: "md",
                    variant: "secondary",
                    text: t("Cancel"),
                    onPress: onCancel,
                    grow: true
                }),
                /* @__PURE__ */ jsx(Button, {
                    size: "md",
                    variant: "destructive",
                    text: t("Reset"),
                    icon: findAssetId("TrashIcon"),
                    onPress: onReset,
                    grow: true
                }),
                /* @__PURE__ */ jsx(Button, {
                    size: "md",
                    variant: "secondary",
                    text: t("Repair"),
                    onPress: onRepair,
                    grow: true
                })
            ]
        });
        var saveButton = /* @__PURE__ */ jsx(Button, {
            size: oneRow ? "md" : "lg",
            variant: "primary",
            text: saving ? t("Saving...") : t("Save"),
            loading: saving,
            onPress: onSave,
            grow: true
        });
        return /* @__PURE__ */ jsx(View, {
            style: [
                styles.footer,
                room
            ],
            children: oneRow ? /* @__PURE__ */ jsxs(View, {
                style: styles.footerRow,
                children: [
                    others,
                    saveButton
                ]
            }) : /* @__PURE__ */ jsxs(Fragment, {
                children: [
                    /* @__PURE__ */ jsx(View, {
                        style: styles.footerRow,
                        children: others
                    }),
                    /* @__PURE__ */ jsx(View, {
                        style: styles.footerRow,
                        children: saveButton
                    })
                ]
            })
        });
    }
    var BRAND, useStyles, Pill, PICKER_DEFAULTS, toHex, BadgePicker, BadgeOrder, EMPTY_SHOP, GRID_GAP, GridTile, ShopGrid, EFFECT_TILE, EFFECT_ASPECT, EFFECT_THUMB_WIDTH, DECORATION_TILE, DECORATION_THUMB, NAMEPLATE_TILE, NAMEPLATE_THUMB, FRAME_THUMB, DecorationPicker, EffectPicker, FramePicker, NameplatePicker, NAME_COLOR, NameStylePicker, avatarOf, LAST_STAGE, ONE_ROW_WIDTH;
    var init_Editor = __esm({
        "src/plugins/customProfile/Editor.tsx" () {
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_libs();
            init_insets();
            init_libs();
            init_react();
            init_react_native();
            init_common();
            init_hooks();
            init_dialogs();
            init_data();
            init_discordTables();
            init_JoinCard();
            init_publish();
            init_store();
            init_jsx();
            BRAND = "#5865f2";
            useStyles = createStyles({
                sectionLabel: {
                    textTransform: "uppercase",
                    letterSpacing: 0.6
                },
                wrap: {
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 6
                },
                pill: {
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 5,
                    paddingHorizontal: 12,
                    paddingVertical: 5,
                    borderRadius: 99,
                    borderWidth: 1.5,
                    borderColor: semanticColorOf("BORDER_SUBTLE", "BACKGROUND_MOD_STRONG", "BACKGROUND_MOD_NORMAL"),
                    backgroundColor: semanticColorOf("BACKGROUND_MOD_SUBTLE", "BACKGROUND_MOD_NORMAL", "BACKGROUND_BASE_LOW")
                },
                pillOn: {
                    borderColor: BRAND,
                    backgroundColor: "rgba(88, 101, 242, 0.2)"
                },
                // The editor draws a few hundred labels in pills and tiles; plain text styled like Discord's costs a fraction of
                // its Text component
                pillLabel: _object_spread_props(_object_spread({}, TextStyleSheet["text-xs/medium"]), {
                    color: semanticColorOf("TEXT_MUTED", "TEXT_SUBTLE")
                }),
                pillLabelOn: _object_spread_props(_object_spread({}, TextStyleSheet["text-xs/bold"]), {
                    color: semanticColorOf("TEXT_DEFAULT", "TEXT_NORMAL")
                }),
                tile: {
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    borderWidth: 1.5,
                    borderColor: semanticColorOf("BORDER_SUBTLE", "BACKGROUND_MOD_STRONG", "BACKGROUND_MOD_NORMAL"),
                    backgroundColor: semanticColorOf("BACKGROUND_MOD_SUBTLE", "BACKGROUND_MOD_NORMAL", "BACKGROUND_BASE_LOW")
                },
                effectTile: {
                    borderRadius: 8,
                    padding: 2
                },
                effectImage: {
                    position: "absolute",
                    top: 2,
                    left: 2,
                    right: 2,
                    bottom: 2,
                    borderRadius: 6
                },
                effectName: _object_spread_props(_object_spread({}, TextStyleSheet["text-xxs/semibold"]), {
                    position: "absolute",
                    left: 3,
                    right: 3,
                    bottom: 3,
                    textAlign: "center",
                    paddingHorizontal: 2,
                    paddingVertical: 1,
                    borderRadius: 4,
                    overflow: "hidden",
                    backgroundColor: "rgba(0, 0, 0, 0.55)",
                    color: "#ffffff"
                }),
                namePreview: _object_spread_props(_object_spread({}, TextStyleSheet["text-lg/semibold"]), {
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    borderRadius: 8,
                    overflow: "hidden",
                    backgroundColor: "rgba(0, 0, 0, 0.25)"
                }),
                divider: {
                    height: 1,
                    backgroundColor: semanticColorOf("BORDER_SUBTLE", "BACKGROUND_MOD_NORMAL", "BACKGROUND_MOD_STRONG")
                },
                footer: {
                    gap: 8,
                    paddingTop: 10,
                    borderTopWidth: 1,
                    borderTopColor: semanticColorOf("BORDER_SUBTLE", "BACKGROUND_MOD_NORMAL", "BACKGROUND_MOD_STRONG"),
                    backgroundColor: semanticColorOf("BACKGROUND_BASE_LOWER", "BACKGROUND_BASE_LOW")
                },
                footerRow: {
                    flexDirection: "row",
                    gap: 8
                }
            });
            Pill = memo(function Pill2(param) {
                var { label, icon, active: active2, onPress } = param;
                var styles = useStyles();
                return /* @__PURE__ */ jsxs(Pressable, {
                    onPress,
                    style: [
                        styles.pill,
                        active2 && styles.pillOn
                    ],
                    accessibilityRole: "button",
                    accessibilityState: {
                        selected: active2
                    },
                    children: [
                        icon ? /* @__PURE__ */ jsx(Image, {
                            source: {
                                uri: icon
                            },
                            style: {
                                width: 16,
                                height: 16
                            },
                            resizeMode: "contain",
                            resizeMethod: "resize"
                        }) : null,
                        /* @__PURE__ */ jsx(Text2, {
                            style: active2 ? styles.pillLabelOn : styles.pillLabel,
                            children: label
                        })
                    ]
                });
            });
            PICKER_DEFAULTS = {
                mediaType: "photo",
                videoQuality: "high",
                quality: 1,
                maxWidth: 0,
                maxHeight: 0,
                includeBase64: false,
                cameraType: "back",
                selectionLimit: 1,
                saveToPhotos: false,
                durationLimit: 0,
                includeExtra: false,
                presentationStyle: "pageSheet"
            };
            toHex = (n)=>n != null ? "#".concat(n.toString(16).padStart(6, "0")) : "";
            BadgePicker = memo(function BadgePicker2(_param) {
                var { set } = _param, data = _object_without_properties(_param, [
                    "set"
                ]);
                var _data_badgeFlags;
                var selected = (_data_badgeFlags = data.badgeFlags) !== null && _data_badgeFlags !== void 0 ? _data_badgeFlags : 0;
                var _data_nitroLevel;
                var nitroType = (_data_nitroLevel = data.nitroLevel) !== null && _data_nitroLevel !== void 0 ? _data_nitroLevel : -1;
                var _data_boostMonths;
                var boostLevel = (_data_boostMonths = data.boostMonths) !== null && _data_boostMonths !== void 0 ? _data_boostMonths : -1;
                var _data_customBadgeIds;
                var customIds = (_data_customBadgeIds = data.customBadgeIds) !== null && _data_customBadgeIds !== void 0 ? _data_customBadgeIds : [];
                var _data_tieredBadges;
                var tiered = (_data_tieredBadges = data.tieredBadges) !== null && _data_tieredBadges !== void 0 ? _data_tieredBadges : {};
                var hasOldName = customIds.includes("oldname");
                var giftId = customIds.find((x)=>GIFT_IDS.includes(x));
                var toggleSpecial = (id)=>set("customBadgeIds", customIds.includes(id) ? customIds.filter((x)=>x !== id) : [
                        ...customIds,
                        id
                    ]);
                var styles = useStyles();
                var _data_oldName;
                return /* @__PURE__ */ jsxs(Stack, {
                    spacing: 10,
                    children: [
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Badges")
                        }),
                        /* @__PURE__ */ jsx(View, {
                            style: styles.wrap,
                            children: BADGES.map((b2)=>/* @__PURE__ */ jsx(Pill, {
                                    label: t(b2.label),
                                    icon: b2.icon,
                                    active: !!(selected & b2.flag),
                                    onPress: ()=>set("badgeFlags", selected ^ b2.flag)
                                }, b2.flag))
                        }),
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Evolving Nitro Badge")
                        }),
                        /* @__PURE__ */ jsxs(View, {
                            style: styles.wrap,
                            children: [
                                /* @__PURE__ */ jsx(Pill, {
                                    label: t("None"),
                                    active: nitroType === -1,
                                    onPress: ()=>set("nitroLevel", -1)
                                }),
                                NITRO_LEVELS.map((n, i)=>/* @__PURE__ */ jsx(Pill, {
                                        label: t(n.label),
                                        icon: n.icon,
                                        active: nitroType === i,
                                        onPress: ()=>{
                                            set("nitroLevel", i);
                                            if (i >= 1) set("nitro", true);
                                        }
                                    }, i))
                            ]
                        }),
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Special Badges")
                        }),
                        /* @__PURE__ */ jsxs(View, {
                            style: styles.wrap,
                            children: [
                                /* @__PURE__ */ jsx(Pill, {
                                    label: t("Old username"),
                                    icon: OLD_NAME_BADGE_ICON,
                                    active: hasOldName,
                                    onPress: ()=>toggleSpecial("oldname")
                                }),
                                [
                                    "quest",
                                    "meadow",
                                    "orbs"
                                ].map((id)=>/* @__PURE__ */ jsx(Pill, {
                                        label: t(SPECIAL_BADGES[id].label),
                                        icon: SPECIAL_BADGES[id].icon,
                                        active: customIds.includes(id),
                                        onPress: ()=>toggleSpecial(id)
                                    }, id))
                            ]
                        }),
                        hasOldName && /* @__PURE__ */ jsx(TextInput, {
                            label: t("Old username displayed in tooltip"),
                            description: t('Ex : Triggerr#5954 \u2014 will appear as "Old username: Triggerr#5954" when hovering the badge.'),
                            value: (_data_oldName = data.oldName) !== null && _data_oldName !== void 0 ? _data_oldName : "",
                            placeholder: t("OldUser#0000"),
                            autoCapitalize: "none",
                            onChange: (v)=>set("oldName", v)
                        }),
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Gifting")
                        }),
                        /* @__PURE__ */ jsxs(View, {
                            style: styles.wrap,
                            children: [
                                /* @__PURE__ */ jsx(Pill, {
                                    label: t("None"),
                                    active: !giftId,
                                    onPress: ()=>set("customBadgeIds", customIds.filter((x)=>!GIFT_IDS.includes(x)))
                                }),
                                GIFT_IDS.map((id, i)=>/* @__PURE__ */ jsx(Pill, {
                                        label: t(GIFT_TIER_NAMES[i]),
                                        icon: SPECIAL_BADGES[id].icon,
                                        active: giftId === id,
                                        onPress: ()=>set("customBadgeIds", [
                                                ...customIds.filter((x)=>!GIFT_IDS.includes(x)),
                                                id
                                            ])
                                    }, id))
                            ]
                        }),
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Boost Badge (Server Booster)")
                        }),
                        /* @__PURE__ */ jsxs(View, {
                            style: styles.wrap,
                            children: [
                                /* @__PURE__ */ jsx(Pill, {
                                    label: t("None"),
                                    active: boostLevel === -1,
                                    onPress: ()=>set("boostMonths", -1)
                                }),
                                BOOST_LABELS.map((label, i)=>/* @__PURE__ */ jsx(Pill, {
                                        label: t(label),
                                        icon: BOOST_ICONS[i],
                                        active: boostLevel === i,
                                        onPress: ()=>set("boostMonths", i)
                                    }, i))
                            ]
                        }),
                        TIERED_BADGES.map((type)=>{
                            var _tiered_type_key;
                            var current = (_tiered_type_key = tiered[type.key]) !== null && _tiered_type_key !== void 0 ? _tiered_type_key : -1;
                            var pick = (tier)=>{
                                var next = _object_spread({}, tiered);
                                if (tier < 0) delete next[type.key];
                                else next[type.key] = tier;
                                set("tieredBadges", next);
                            };
                            return /* @__PURE__ */ jsxs(Stack, {
                                spacing: 10,
                                children: [
                                    /* @__PURE__ */ jsx(SectionLabel, {
                                        children: t(type.label)
                                    }),
                                    /* @__PURE__ */ jsxs(View, {
                                        style: styles.wrap,
                                        children: [
                                            /* @__PURE__ */ jsx(Pill, {
                                                label: t("None"),
                                                active: current === -1,
                                                onPress: ()=>pick(-1)
                                            }),
                                            type.tiers.map((tier, i)=>/* @__PURE__ */ jsx(Pill, {
                                                    label: t(tier.label),
                                                    icon: tier.icon,
                                                    active: current === i,
                                                    onPress: ()=>pick(i)
                                                }, i))
                                        ]
                                    })
                                ]
                            }, type.key);
                        })
                    ]
                });
            });
            BadgeOrder = memo(function BadgeOrder2(_param) {
                var { set } = _param, data = _object_without_properties(_param, [
                    "set"
                ]);
                var _data_badgeOrder;
                var styles = useStyles();
                var shown2 = buildBadges(data, t);
                var keys = shown2.map((b2)=>b2.key);
                var save = (next)=>set("badgeOrder", next);
                var move = (from, to)=>{
                    if (to < 0 || to >= keys.length) return;
                    var next = [
                        ...keys
                    ];
                    [next[from], next[to]] = [
                        next[to],
                        next[from]
                    ];
                    save(next);
                };
                if (shown2.length < 2) return null;
                var arrow = (label, enabled2, onPress, name)=>/* @__PURE__ */ jsx(Pressable, {
                        onPress: enabled2 ? onPress : void 0,
                        disabled: !enabled2,
                        accessibilityRole: "button",
                        accessibilityLabel: name,
                        hitSlop: 6,
                        style: [
                            styles.pill,
                            {
                                opacity: enabled2 ? 1 : 0.35,
                                minWidth: 40,
                                justifyContent: "center"
                            }
                        ],
                        children: /* @__PURE__ */ jsx(Text2, {
                            style: styles.pillLabel,
                            children: label
                        })
                    });
                return /* @__PURE__ */ jsxs(Stack, {
                    spacing: 10,
                    children: [
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Badge order")
                        }),
                        /* @__PURE__ */ jsx(Text2, {
                            style: styles.pillLabel,
                            children: t("The first badge is drawn first. Use the arrows to move a badge.")
                        }),
                        shown2.map((b2, i)=>/* @__PURE__ */ jsxs(View, {
                                style: {
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 8
                                },
                                children: [
                                    /* @__PURE__ */ jsx(View, {
                                        style: {
                                            flex: 1
                                        },
                                        children: /* @__PURE__ */ jsx(Pill, {
                                            label: "".concat(i + 1, ". ").concat(b2.label),
                                            icon: b2.icon,
                                            active: false,
                                            onPress: ()=>{}
                                        })
                                    }),
                                    arrow("\u21C8", i > 0, ()=>move(i, 0), "".concat(b2.label, ": move to the start")),
                                    arrow("\u25B2", i > 0, ()=>move(i, i - 1), "".concat(b2.label, ": move earlier")),
                                    arrow("\u25BC", i < keys.length - 1, ()=>move(i, i + 1), "".concat(b2.label, ": move later"))
                                ]
                            }, b2.key)),
                        ((_data_badgeOrder = data.badgeOrder) === null || _data_badgeOrder === void 0 ? void 0 : _data_badgeOrder.length) ? /* @__PURE__ */ jsx(View, {
                            style: styles.wrap,
                            children: /* @__PURE__ */ jsx(Pill, {
                                label: t("Back to the usual order"),
                                active: false,
                                onPress: ()=>set("badgeOrder", void 0)
                            })
                        }) : null
                    ]
                });
            });
            EMPTY_SHOP = {
                0: [],
                1: [],
                2: [],
                3: []
            };
            GRID_GAP = 6;
            GridTile = memo(function GridTile2(param) {
                var { item, size, active: active2, fit, named, onPick } = param;
                var styles = useStyles();
                var [failed, setFailed] = useState(0);
                var uri = failed === 0 ? item.thumbnail : failed === 1 ? item.fallback : void 0;
                return /* @__PURE__ */ jsxs(Pressable, {
                    accessibilityLabel: item.name,
                    accessibilityState: {
                        selected: active2
                    },
                    onPress: ()=>onPick(item.id),
                    style: [
                        styles.tile,
                        size,
                        styles.effectTile,
                        active2 && styles.pillOn
                    ],
                    children: [
                        uri ? /* @__PURE__ */ jsx(Image, {
                            source: {
                                uri
                            },
                            style: styles.effectImage,
                            resizeMode: fit,
                            resizeMethod: "resize",
                            onError: ()=>setFailed((f)=>f === 0 && item.fallback ? 1 : 2)
                        }) : null,
                        (named || !uri) && /* @__PURE__ */ jsx(Text2, {
                            numberOfLines: 2,
                            style: styles.effectName,
                            children: item.name
                        })
                    ]
                });
            });
            ShopGrid = memo(function ShopGrid2(param) {
                var { items, tile, selected, fit, named, onPick } = param;
                var [width, setWidth] = useState(0);
                var columns = Math.max(1, Math.floor((width + GRID_GAP) / (tile.width + GRID_GAP)));
                var tileWidth = Math.max(1, (width - GRID_GAP * (columns - 1)) / columns);
                var size = useMemo(()=>({
                        width: tileWidth,
                        height: tileWidth * tile.height / tile.width
                    }), [
                    tileWidth,
                    tile.width,
                    tile.height
                ]);
                var rowHeight = size.height + GRID_GAP;
                var rows = Math.ceil(items.length / columns);
                var height = Math.min(300, Math.max(rowHeight, rows * rowHeight - GRID_GAP));
                if (!items.length) return null;
                return /* @__PURE__ */ jsx(View, {
                    style: {
                        height
                    },
                    onLayout: (e)=>setWidth(e.nativeEvent.layout.width),
                    children: width > 0 && /* @__PURE__ */ jsx(FlatList, {
                        data: items,
                        extraData: selected,
                        numColumns: columns,
                        nestedScrollEnabled: true,
                        initialNumToRender: Math.ceil(300 / rowHeight),
                        maxToRenderPerBatch: 2,
                        windowSize: 3,
                        getItemLayout: (_, index)=>({
                                length: rowHeight,
                                offset: rowHeight * index,
                                index
                            }),
                        keyExtractor: (item)=>item.id,
                        columnWrapperStyle: columns > 1 ? {
                            gap: GRID_GAP
                        } : void 0,
                        contentContainerStyle: {
                            gap: GRID_GAP
                        },
                        renderItem: (param)=>{
                            var { item } = param;
                            return /* @__PURE__ */ jsx(GridTile, {
                                item,
                                size,
                                active: selected === item.id,
                                fit,
                                named,
                                onPick
                            });
                        }
                    }, columns)
                });
            });
            EFFECT_TILE = {
                width: 64,
                height: 86
            };
            EFFECT_ASPECT = 880 / 450;
            EFFECT_THUMB_WIDTH = PixelRatio.getPixelSizeForLayoutSize(EFFECT_TILE.width + GRID_GAP);
            DECORATION_TILE = {
                width: 52,
                height: 52
            };
            DECORATION_THUMB = PixelRatio.getPixelSizeForLayoutSize(DECORATION_TILE.width + GRID_GAP);
            NAMEPLATE_TILE = {
                width: 150,
                height: 44
            };
            NAMEPLATE_THUMB = {
                width: PixelRatio.getPixelSizeForLayoutSize(NAMEPLATE_TILE.width * 1.3),
                height: PixelRatio.getPixelSizeForLayoutSize(NAMEPLATE_TILE.height * 1.3)
            };
            FRAME_THUMB = {
                width: PixelRatio.getPixelSizeForLayoutSize(EFFECT_TILE.width + GRID_GAP),
                height: PixelRatio.getPixelSizeForLayoutSize((EFFECT_TILE.width + GRID_GAP) * EFFECT_TILE.height / EFFECT_TILE.width)
            };
            DecorationPicker = memo(function DecorationPicker2(param) {
                var { selected, shop, set } = param;
                var items = useMemo(()=>{
                    var seen = /* @__PURE__ */ new Set();
                    return [
                        ...shop.map((dec)=>({
                                id: dec.skuId,
                                label: dec.name
                            })),
                        ...AVATAR_DECORATIONS
                    ].filter((dec)=>!seen.has(dec.id) && !!seen.add(dec.id)).map((dec)=>({
                            id: dec.id,
                            name: dec.label,
                            thumbnail: shopThumbnail(getDecorationUrl(dec.id), DECORATION_THUMB, DECORATION_THUMB)
                        }));
                }, [
                    shop
                ]);
                var pick = useCallback((id)=>set("decorationAsset", selected === id ? void 0 : id), [
                    selected,
                    set
                ]);
                return /* @__PURE__ */ jsx(ShopSection, {
                    label: t("Avatar decoration"),
                    items,
                    tile: DECORATION_TILE,
                    selected,
                    fit: "contain",
                    named: false,
                    onPick: pick,
                    onNone: ()=>set("decorationAsset", void 0)
                });
            });
            EffectPicker = memo(function EffectPicker2(param) {
                var { selected, shop, set } = param;
                var items = useMemo(()=>shop.map((param)=>{
                        var { skuId, name, item } = param;
                        var _item_thumbnailPreviewSrc, _ref;
                        var preview = (_ref = (_item_thumbnailPreviewSrc = item.thumbnailPreviewSrc) !== null && _item_thumbnailPreviewSrc !== void 0 ? _item_thumbnailPreviewSrc : item.staticFrameSrc) !== null && _ref !== void 0 ? _ref : item.reducedMotionSrc;
                        return {
                            id: skuId,
                            name,
                            thumbnail: typeof preview === "string" ? shopThumbnail(preview, EFFECT_THUMB_WIDTH, EFFECT_THUMB_WIDTH * EFFECT_ASPECT) : void 0
                        };
                    }), [
                    shop
                ]);
                var pick = useCallback((id)=>set("profileEffectId", selected === id ? void 0 : id), [
                    selected,
                    set
                ]);
                return /* @__PURE__ */ jsx(ShopSection, {
                    label: t("Profile Effect"),
                    items,
                    tile: EFFECT_TILE,
                    selected,
                    fit: "cover",
                    named: true,
                    onPick: pick,
                    onNone: ()=>set("profileEffectId", void 0)
                });
            });
            FramePicker = memo(function FramePicker2(param) {
                var { selected, shop, set } = param;
                var items = useMemo(()=>shop.map((frame)=>{
                        var image = shopThumbnail(getDecorationUrl(frame.skuId), FRAME_THUMB.width, FRAME_THUMB.height);
                        var layer = frameThumbnail(frame);
                        return {
                            id: frame.skuId,
                            name: frame.name,
                            thumbnail: layer ? shopThumbnail(layer, FRAME_THUMB.width, FRAME_THUMB.height) : image,
                            fallback: layer ? image : void 0
                        };
                    }), [
                    shop
                ]);
                var pick = useCallback((id)=>set("profileFrameId", selected === id ? void 0 : id), [
                    selected,
                    set
                ]);
                return /* @__PURE__ */ jsx(ShopSection, {
                    label: t("Profile frame"),
                    items,
                    tile: EFFECT_TILE,
                    selected,
                    fit: "contain",
                    named: true,
                    onPick: pick,
                    onNone: ()=>set("profileFrameId", void 0)
                });
            });
            NameplatePicker = memo(function NameplatePicker2(param) {
                var { selected, shop, set } = param;
                var items = useMemo(()=>shop.map((plate)=>({
                            id: plate.skuId,
                            name: plate.name,
                            thumbnail: shopThumbnail(getDecorationUrl(plate.skuId), NAMEPLATE_THUMB.width, NAMEPLATE_THUMB.height)
                        })), [
                    shop
                ]);
                var pick = useCallback((id)=>{
                    var plate = shop.find((p)=>p.skuId === id);
                    set("nameplate", selected === id || !plate ? void 0 : {
                        skuId: plate.skuId,
                        asset: plate.item.asset,
                        label: plate.item.label,
                        palette: plate.item.palette
                    });
                }, [
                    selected,
                    shop,
                    set
                ]);
                return /* @__PURE__ */ jsx(ShopSection, {
                    label: t("Nameplate"),
                    items,
                    tile: NAMEPLATE_TILE,
                    selected,
                    fit: "cover",
                    named: true,
                    onPick: pick,
                    onNone: ()=>set("nameplate", void 0)
                });
            });
            NAME_COLOR = 10275839;
            NameStylePicker = memo(function NameStylePicker2(param) {
                var { value, previewName, set } = param;
                var _fonts_find, _effects_find;
                var styles = useStyles();
                var fonts = useMemo(nameFonts, []);
                var effects = useMemo(nameEffects, []);
                if (!fonts.length || !effects.length) return /* @__PURE__ */ jsxs(Stack, {
                    spacing: 10,
                    children: [
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Display name style")
                        }),
                        /* @__PURE__ */ jsx(Text, {
                            variant: "text-xs/medium",
                            color: "text-muted",
                            children: t("This version of Discord has no display name styles.")
                        })
                    ]
                });
                var _fonts_find_id, _effects_find_id;
                var current = value !== null && value !== void 0 ? value : {
                    fontId: (_fonts_find_id = (_fonts_find = fonts.find((font)=>font.name === "Default")) === null || _fonts_find === void 0 ? void 0 : _fonts_find.id) !== null && _fonts_find_id !== void 0 ? _fonts_find_id : fonts[0].id,
                    effectId: (_effects_find_id = (_effects_find = effects.find((effect)=>effect.name === "Solid")) === null || _effects_find === void 0 ? void 0 : _effects_find.id) !== null && _effects_find_id !== void 0 ? _effects_find_id : effects[0].id,
                    colors: [
                        NAME_COLOR
                    ]
                };
                var update = (patch2)=>set("displayNameStyles", _object_spread({}, current, patch2));
                var _current_colors_;
                var first = (_current_colors_ = current.colors[0]) !== null && _current_colors_ !== void 0 ? _current_colors_ : NAME_COLOR;
                var second = current.colors[1];
                return /* @__PURE__ */ jsxs(Stack, {
                    spacing: 10,
                    children: [
                        /* @__PURE__ */ jsx(SectionLabel, {
                            children: t("Display name style")
                        }),
                        /* @__PURE__ */ jsx(Text2, {
                            style: [
                                styles.namePreview,
                                {
                                    color: toHex(first)
                                }
                            ],
                            numberOfLines: 1,
                            children: previewName
                        }),
                        /* @__PURE__ */ jsxs(View, {
                            style: styles.wrap,
                            children: [
                                /* @__PURE__ */ jsx(Pill, {
                                    label: t("None"),
                                    active: !value,
                                    onPress: ()=>set("displayNameStyles", void 0)
                                }),
                                fonts.map((font)=>/* @__PURE__ */ jsx(Pill, {
                                        label: font.name,
                                        active: (value === null || value === void 0 ? void 0 : value.fontId) === font.id,
                                        onPress: ()=>update({
                                                fontId: font.id
                                            })
                                    }, font.id))
                            ]
                        }),
                        /* @__PURE__ */ jsx(View, {
                            style: styles.wrap,
                            children: effects.map((effect)=>/* @__PURE__ */ jsx(Pill, {
                                    label: effect.name,
                                    active: (value === null || value === void 0 ? void 0 : value.effectId) === effect.id,
                                    onPress: ()=>update({
                                            effectId: effect.id
                                        })
                                }, effect.id))
                        }),
                        /* @__PURE__ */ jsx(ColorField, {
                            label: t("Color 1"),
                            value: first,
                            placeholder: toHex(NAME_COLOR),
                            onChange: (v)=>v != null && update({
                                    colors: [
                                        v,
                                        ...current.colors.slice(1)
                                    ]
                                })
                        }),
                        /* @__PURE__ */ jsx(ColorField, {
                            label: t("Color 2"),
                            value: second,
                            placeholder: "".concat(toHex(first), " (").concat(t("optional"), ")"),
                            onChange: (v)=>update({
                                    colors: v != null ? [
                                        first,
                                        v
                                    ] : [
                                        first
                                    ]
                                })
                        }),
                        /* @__PURE__ */ jsx(Text, {
                            variant: "text-xs/medium",
                            color: "text-muted",
                            children: t("The second color is for Gradient, Glow and Prism.")
                        })
                    ]
                });
            });
            avatarOf = (user)=>{
                try {
                    var _findByProps_getUserAvatarURL, _findByProps;
                    var _findByProps_getUserAvatarURL1;
                    return (_findByProps_getUserAvatarURL1 = (_findByProps = findByProps("getUserAvatarURL")) === null || _findByProps === void 0 ? void 0 : (_findByProps_getUserAvatarURL = _findByProps.getUserAvatarURL) === null || _findByProps_getUserAvatarURL === void 0 ? void 0 : _findByProps_getUserAvatarURL.call(_findByProps, user, false, 64)) !== null && _findByProps_getUserAvatarURL1 !== void 0 ? _findByProps_getUserAvatarURL1 : void 0;
                } catch (e) {
                    return void 0;
                }
            };
            LAST_STAGE = 5;
            ONE_ROW_WIDTH = 560;
        }
    });
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    init_libs();
    init_react_native();
    init_react();
    // src/plugins/customProfile/index.tsx
    init_libs();
    init_libs();
    init_libs();
    init_libs();
    init_libs();
    // shims/api.js
    var definePlugin = (def)=>def;
    function onSettingChange(store2, cb) {
        var emitter = store2[Symbol.for("vendetta.storage.emitter")];
        if (!emitter) return ()=>{};
        var listener = (_, data)=>cb(data.path[0]);
        emitter.on("SET", listener);
        return ()=>emitter.off("SET", listener);
    }
    // src/plugins/customProfile/index.tsx
    init_common();
    init_hooks();
    // src/plugins/profileBadges.ts
    init_libs();
    init_libs();
    var extenders = /* @__PURE__ */ new Map();
    var sources = /* @__PURE__ */ new Map();
    var unpatch;
    function linkedBadge(id, description, uri) {
        sources.set(id, uri);
        return {
            id,
            description,
            icon: "dummy",
            iconSrc: uri
        };
    }
    var isPluginBadge = (badge)=>typeof (badge === null || badge === void 0 ? void 0 : badge.id) === "string" && sources.has(badge.id);
    function extendProfileBadges(key, extend) {
        unpatch !== null && unpatch !== void 0 ? unpatch : unpatch = patch();
        extenders.set(key, extend);
        return ()=>{
            extenders.delete(key);
            if (extenders.size) return;
            unpatch === null || unpatch === void 0 ? void 0 : unpatch();
            unpatch = void 0;
        };
    }
    function patch() {
        var useBadges = findByName("useBadges", false);
        if (typeof (useBadges === null || useBadges === void 0 ? void 0 : useBadges.default) !== "function") throw new Error("Discord's profile badges weren't found");
        var unpatches = [];
        unpatches.push(instead("default", useBadges, function(args, original) {
            var _args_;
            var result = original.apply(this, args);
            var userId = (_args_ = args[0]) === null || _args_ === void 0 ? void 0 : _args_.userId;
            if (!userId || !Array.isArray(result)) return result;
            for (var [key, extend] of extenders){
                try {
                    result = extend(userId, result);
                } catch (e) {
                    console.error("[Sycord] ".concat(key, " couldn't change the badges"), e);
                }
            }
            return result;
        }));
        var withSource = (props)=>{
            var uri = (props === null || props === void 0 ? void 0 : props.id) && sources.get(props.id);
            return uri ? _object_spread_props(_object_spread({}, props), {
                source: {
                    uri
                }
            }) : props;
        };
        var badge = findByName("ProfileBadge", false);
        if (typeof (badge === null || badge === void 0 ? void 0 : badge.default) === "function") {
            unpatches.push(before("default", badge, (args)=>void (args[0] = withSource(args[0]))));
        } else {
            var runtime = findByProps("jsx", "jsxs");
            var check = (args)=>{
                var _type_type;
                var type = args[0];
                var name = typeof type === "function" ? type.name : type === null || type === void 0 ? void 0 : (_type_type = type.type) === null || _type_type === void 0 ? void 0 : _type_type.name;
                if (name === "ProfileBadge") args[1] = withSource(args[1]);
            };
            if (runtime) unpatches.push(before("jsx", runtime, check), before("jsxs", runtime, check));
        }
        var ids = findByProps("resolveProfileBadgeId");
        for (var key of [
            "resolveProfileBadgeId",
            "toProfileBadgeLegacyId"
        ]){
            if (typeof (ids === null || ids === void 0 ? void 0 : ids[key]) === "function") {
                unpatches.push(instead(key, ids, function(args, original) {
                    return typeof args[0] === "string" && sources.has(args[0]) ? args[0] : original.apply(this, args);
                }));
            }
        }
        return ()=>unpatches.forEach((u)=>u());
    }
    // src/plugins/ui/pages.tsx
    init_libs();
    init_jsx();
    function openPage(title, Page, navigation) {
        if (navigation) {
            navigation.push("BUNNY_CUSTOM_PAGE", {
                title,
                render: ()=>/* @__PURE__ */ jsx(Page, {
                        close: ()=>navigation.goBack()
                    })
            });
            return;
        }
        var modals = findByProps("pushLazy");
        var _findByProps;
        var { Navigator, getHeaderCloseButton } = (_findByProps = findByProps("Navigator", "getHeaderCloseButton")) !== null && _findByProps !== void 0 ? _findByProps : {};
        if (typeof (modals === null || modals === void 0 ? void 0 : modals.push) !== "function" || !Navigator || typeof getHeaderCloseButton !== "function") throw new Error("Discord's screens weren't found");
        var close = ()=>modals.pop();
        modals.push(()=>/* @__PURE__ */ jsx(Navigator, {
                initialRouteName: "SYCORD_PAGE",
                screens: {
                    SYCORD_PAGE: {
                        title,
                        headerLeft: getHeaderCloseButton(close),
                        render: ()=>/* @__PURE__ */ jsx(Page, {
                                close
                            })
                    }
                }
            }));
    }
    // src/plugins/customProfile/badges.ts
    init_libs();
    init_libs();
    init_common();
    var PROFILE_ID_PREFIX = "ec_cp_";
    var ID_BASE = 9e4;
    var ID_SPAN = 9e3;
    var idCache = /* @__PURE__ */ new Map();
    function badgeTypeId(key) {
        var id = idCache.get(key);
        if (id == null) {
            var h = 0;
            for(var i = 0; i < key.length; i++)h = h * 31 + key.charCodeAt(i) >>> 0;
            id = ID_BASE + h % ID_SPAN;
            idCache.set(key, id);
        }
        return id;
    }
    var isOurId = (id)=>typeof id === "number" && id >= ID_BASE && id < ID_BASE + ID_SPAN;
    var profileBadgeId = (key)=>PROFILE_ID_PREFIX + key;
    var active = [];
    var layout = {};
    var currentUser = ()=>void 0;
    var saveLayout = ()=>{};
    var entryCache = /* @__PURE__ */ new Map();
    var BadgeDirectoryStore = ()=>getStore("BadgeDirectoryStore");
    function emitCatalogChange() {
        try {
            var _BadgeDirectoryStore_emitChange, _BadgeDirectoryStore;
            (_BadgeDirectoryStore = BadgeDirectoryStore()) === null || _BadgeDirectoryStore === void 0 ? void 0 : (_BadgeDirectoryStore_emitChange = _BadgeDirectoryStore.emitChange) === null || _BadgeDirectoryStore_emitChange === void 0 ? void 0 : _BadgeDirectoryStore_emitChange.call(_BadgeDirectoryStore);
        } catch (e) {}
    }
    var badgeTypes = ()=>{
        var _moduleAt;
        return (_moduleAt = moduleAt("../discord_common/js/shared/shared-constants/BadgeId.tsx")) === null || _moduleAt === void 0 ? void 0 : _moduleAt.BadgeId;
    };
    function setManagedBadges(badges) {
        active = badges;
        var types = badgeTypes();
        for (var b2 of badges){
            var id = badgeTypeId(b2.key);
            var name = (PROFILE_ID_PREFIX + b2.key).toUpperCase();
            try {
                if (types) {
                    types[id] = name;
                    types[name] = id;
                }
            } catch (e) {}
        }
        emitCatalogChange();
    }
    function setBadgeLayout(next) {
        layout = next;
        emitCatalogChange();
    }
    function catalogEntry(b2, hidden) {
        var cacheKey = "".concat(b2.key, "\0").concat(hidden, "\0").concat(b2.label, "\0").concat(b2.icon);
        var entry = entryCache.get(cacheKey);
        if (!entry) {
            entry = {
                badge_id: badgeTypeId(b2.key),
                owned: true,
                hidden,
                name: b2.label,
                description: b2.label,
                simple_icon_url: b2.icon,
                simple_icon_raster_url: b2.icon,
                complex_icon_static_url: b2.icon,
                tiers: [],
                current_tier: null,
                next_tier: null,
                requirements: [],
                progress: [],
                tier_obtained_at: {},
                obtained_at: null
            };
            entryCache.set(cacheKey, entry);
        }
        return entry;
    }
    function sortByLayout(items, typeIdOf) {
        var { order } = layout;
        if (!(order === null || order === void 0 ? void 0 : order.length)) return items;
        var rank = new Map(order.map((id, i)=>[
                id,
                i
            ]));
        var ordered2 = items.filter((it)=>rank.has(typeIdOf(it))).sort((a, b2)=>rank.get(typeIdOf(a)) - rank.get(typeIdOf(b2)));
        var next = 0;
        return items.map((it)=>rank.has(typeIdOf(it)) ? ordered2[next++] : it);
    }
    function applyLayout(badges) {
        var _layout_hidden;
        var hidden = new Set((_layout_hidden = layout.hidden) !== null && _layout_hidden !== void 0 ? _layout_hidden : []);
        var typeIdOf = (b2)=>b2.id.startsWith(PROFILE_ID_PREFIX) ? badgeTypeId(b2.id.slice(PROFILE_ID_PREFIX.length)) : void 0;
        return sortByLayout(badges.filter((b2)=>!hidden.has(typeIdOf(b2))), typeIdOf);
    }
    function stripOurIds(body) {
        if (!body || typeof body !== "object") return false;
        var found = false;
        for (var [field, value] of Object.entries(body)){
            if (Array.isArray(value) && value.some(isOurId)) {
                found = true;
                if (/hid/i.test(field)) layout.hidden = value.filter(isOurId);
                else layout.order = [
                    ...value
                ];
                var rest = value.filter((v)=>!isOurId(v));
                if (rest.length) body[field] = rest;
                else delete body[field];
            } else if (value && typeof value === "object" && !Array.isArray(value)) {
                found = stripOurIds(value) || found;
            }
        }
        return found;
    }
    function startBadgeManagement(options2) {
        ({ currentUser, saveLayout } = options2);
        var unpatches = [];
        var store2 = BadgeDirectoryStore();
        if (typeof (store2 === null || store2 === void 0 ? void 0 : store2.getBadges) === "function") {
            unpatches.push(instead("getBadges", store2, function(args, original) {
                var real = original.apply(this, args);
                var me = currentUser();
                var _args_;
                if (!active.length || ((_args_ = args[0]) !== null && _args_ !== void 0 ? _args_ : me) !== me || !Array.isArray(real) || !real.length) return real;
                var _layout_hidden;
                var hidden = new Set((_layout_hidden = layout.hidden) !== null && _layout_hidden !== void 0 ? _layout_hidden : []);
                return sortByLayout(active.map((b2)=>catalogEntry(b2, hidden.has(badgeTypeId(b2.key)))), (e)=>e.badge_id);
            }));
        }
        if (typeof (store2 === null || store2 === void 0 ? void 0 : store2.getBadgeById) === "function") {
            unpatches.push(instead("getBadgeById", store2, function(args, original) {
                var [id, userId] = args;
                if (isOurId(id) && (userId !== null && userId !== void 0 ? userId : currentUser()) === currentUser()) {
                    var _layout_hidden;
                    var b2 = active.find((x)=>badgeTypeId(x.key) === id);
                    var _layout_hidden_includes;
                    if (b2) return catalogEntry(b2, (_layout_hidden_includes = (_layout_hidden = layout.hidden) === null || _layout_hidden === void 0 ? void 0 : _layout_hidden.includes(id)) !== null && _layout_hidden_includes !== void 0 ? _layout_hidden_includes : false);
                }
                return original.apply(this, args);
            }));
        }
        var http2 = findByProps("getAPIBaseURL", "get");
        for (var method of [
            "patch",
            "put",
            "post"
        ]){
            if (typeof (http2 === null || http2 === void 0 ? void 0 : http2[method]) !== "function") continue;
            unpatches.push(instead(method, http2, function(args, original) {
                var req = args[0];
                try {
                    if (active.length && currentUser() && req && typeof req === "object" && req.body && stripOurIds(req.body)) {
                        saveLayout(layout);
                        emitCatalogChange();
                        if (/badge/i.test(String(req.url)) && !Object.keys(req.body).length) {
                            return Promise.resolve({
                                ok: true,
                                status: 200,
                                body: {},
                                headers: {}
                            });
                        }
                    }
                } catch (e) {
                    console.error("[Sycord] CustomProfile couldn't filter the badge layout", e);
                }
                return original.apply(this, args);
            }));
        }
        emitCatalogChange();
        return ()=>{
            unpatches.forEach((u)=>u());
            active = [];
            emitCatalogChange();
        };
    }
    // src/plugins/customProfile/index.tsx
    init_data();
    init_discordTables();
    init_sharing();
    init_store();
    init_jsx();
    var BUTTON_OPTIONS = [
        {
            label: tx("Hidden"),
            value: "none"
        },
        {
            label: tx("Left of the message box"),
            value: "left"
        },
        {
            label: tx("Right of the message box"),
            value: "right"
        }
    ];
    var OUR_DECORATIONS = new Set(AVATAR_DECORATIONS.map((d)=>d.id));
    var SHOP_SKU = /^\d{17,20}$/;
    var DATE_SUFFIX = "T12:00:00Z";
    var nameStyleIds = null;
    var nameStyleIdsTriedAt = 0;
    function knownNameStyle(styles) {
        if (!styles || !Array.isArray(styles.colors) || !styles.colors.length) return void 0;
        if (!nameStyleIds && Date.now() - nameStyleIdsTriedAt > 3e4) {
            nameStyleIdsTriedAt = Date.now();
            var fonts = new Set(nameFonts().map((option)=>option.id)), effects = new Set(nameEffects().map((option)=>option.id));
            if (fonts.size && effects.size) nameStyleIds = {
                fonts,
                effects
            };
        }
        if (!(nameStyleIds === null || nameStyleIds === void 0 ? void 0 : nameStyleIds.fonts.has(styles.fontId)) || !nameStyleIds.effects.has(styles.effectId)) return void 0;
        return {
            fontId: styles.fontId,
            effectId: styles.effectId,
            colors: styles.colors.slice(0, 2)
        };
    }
    var palettes = null;
    var palettesTriedAt = 0;
    function knownPalettes() {
        if (!palettes && Date.now() - palettesTriedAt > 3e4) {
            palettesTriedAt = Date.now();
            palettes = nameplatePalettes();
        }
        return palettes !== null && palettes !== void 0 ? palettes : KNOWN_PALETTES;
    }
    function knownNameplate(plate, pickedHere) {
        if (!plate) return void 0;
        try {
            var _getStore, _product_items;
            var products = (_getStore = getStore("CollectiblesCategoryStore")) === null || _getStore === void 0 ? void 0 : _getStore.products;
            var product = products instanceof Map ? products.get(plate.skuId) : void 0;
            var item = (product === null || product === void 0 ? void 0 : (_product_items = product.items) === null || _product_items === void 0 ? void 0 : _product_items.length) === 1 ? product.items[0] : void 0;
            if ((item === null || item === void 0 ? void 0 : item.type) === CollectibleType.NAMEPLATE && typeof item.asset === "string" && typeof item.palette === "string") {
                return {
                    skuId: plate.skuId,
                    asset: item.asset,
                    label: typeof item.label === "string" ? item.label : void 0,
                    palette: item.palette
                };
            }
        } catch (e) {}
        return pickedHere || plate.palette && knownPalettes().has(plate.palette) ? plate : void 0;
    }
    function sizedPicture(url, width, height) {
        if (!url) return void 0;
        var match = /^https:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)(\/attachments\/[^?#]+)(\?[^#]*)?$/.exec(url);
        if (!match) return url;
        return "https://media.discordapp.net".concat(match[1]).concat(match[2] ? "".concat(match[2], "&") : "?", "width=").concat(width, "&height=").concat(height);
    }
    var EditorPage = (param)=>{
        var { close } = param;
        var CustomProfileEditor2 = (init_Editor(), __toCommonJS(Editor_exports)).default;
        return /* @__PURE__ */ jsx(CustomProfileEditor2, {
            onClose: close
        });
    };
    var openEditor = (navigation)=>openPage(t("Custom Profile"), EditorPage, navigation);
    function OpenButton() {
        var navigation = NavigationNative.useNavigation();
        var JoinCard2 = (init_JoinCard(), __toCommonJS(JoinCard_exports)).default;
        return /* @__PURE__ */ jsxs(Stack, {
            spacing: 12,
            children: [
                /* @__PURE__ */ jsx(Button, {
                    text: t("Open Custom Profile"),
                    variant: "primary",
                    onPress: ()=>openEditor(navigation)
                }),
                /* @__PURE__ */ jsx(JoinCard2, {})
            ]
        });
    }
    var mergeCache = /* @__PURE__ */ new WeakMap();
    function mergeRecord(source, merged, key) {
        var hit = mergeCache.get(source);
        if ((hit === null || hit === void 0 ? void 0 : hit.key) === key) return hit.out;
        var out = Object.create(Object.getPrototypeOf(source));
        for (var k of Reflect.ownKeys(source)){
            var desc = Object.getOwnPropertyDescriptor(source, k);
            if (desc) Object.defineProperty(out, k, _object_spread_props(_object_spread({}, desc), {
                configurable: true
            }));
        }
        for (var [k1, v] of Object.entries(merged))Object.defineProperty(out, k1, {
            value: v,
            writable: true,
            configurable: true,
            enumerable: true
        });
        mergeCache.set(source, {
            key,
            out
        });
        return out;
    }
    function withAppTag(message) {
        try {
            var author = message === null || message === void 0 ? void 0 : message.author;
            if (!(author === null || author === void 0 ? void 0 : author.id) || author.bot) return message;
            var pd = getProfileDataFor(author.id);
            if (!(pd === null || pd === void 0 ? void 0 : pd.appTag)) return message;
            var key = "".concat(author.id, ":").concat(dataVersion());
            var botAuthor = mergeRecord(author, {
                bot: true,
                isNonUserBot: ()=>true
            }, key);
            return mergeRecord(message, {
                author: botAuthor
            }, key);
        } catch (e) {
            return message;
        }
    }
    function monthsAgo(months) {
        var date = /* @__PURE__ */ new Date();
        date.setMonth(date.getMonth() - months);
        return date;
    }
    var fakeCache = /* @__PURE__ */ new Map();
    var building = /* @__PURE__ */ new WeakSet();
    function userIfStaffWorks(fake, raw) {
        try {
            if (!fake || fake === raw) return fake || raw;
            if (typeof (raw === null || raw === void 0 ? void 0 : raw.isStaff) === "function" && typeof fake.isStaff !== "function") return raw;
            return fake;
        } catch (e) {
            return raw;
        }
    }
    function fakeUser(user, forceMe) {
        if (!user || user.__cp_isClone || building.has(user)) return user;
        var pd = getProfileDataFor(user.id);
        if (!pd) return user;
        var cached = fakeCache.get(user.id);
        if (cached && cached.v === dataVersion() && cached.src === user) return cached.fake;
        building.add(user);
        try {
            var isMe = forceMe !== null && forceMe !== void 0 ? forceMe : user.id === myId();
            var real = user.__cp_origUser || user;
            var realUsername = real.username;
            var realGlobalName = real.globalName;
            var clone = Object.create(Object.getPrototypeOf(real));
            var setProp = function(k, v) {
                var enumerable = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
                return Object.defineProperty(clone, k, {
                    value: v,
                    writable: true,
                    configurable: true,
                    enumerable
                });
            };
            for (var key of Reflect.ownKeys(real)){
                if (key === "username" || key === "globalName" || key === "displayName" || key === "discriminator" || key === "__cp_isClone" || key === "__cp_origUser") continue;
                var desc = Object.getOwnPropertyDescriptor(real, key);
                if (!desc) continue;
                var _desc_set;
                if ("value" in desc) Object.defineProperty(clone, key, {
                    value: desc.value,
                    writable: true,
                    configurable: true,
                    enumerable: !!desc.enumerable
                });
                else Object.defineProperty(clone, key, {
                    get: desc.get,
                    set: (_desc_set = desc.set) !== null && _desc_set !== void 0 ? _desc_set : ()=>{},
                    configurable: true,
                    enumerable: !!desc.enumerable
                });
            }
            setProp("__cp_isClone", true, false);
            setProp("__cp_origUser", real, false);
            var fakeUsername = pd.username || realUsername;
            var fakeGlobal = isMe && pd.globalName ? pd.globalName : realGlobalName;
            var fakeDisplay = isMe && pd.globalName ? pd.globalName : realGlobalName || realUsername;
            setProp("username", fakeUsername);
            setProp("globalName", fakeGlobal);
            setProp("displayName", fakeDisplay);
            setProp("discriminator", "0");
            if (pd.email && isMe) setProp("email", pd.email);
            if (pd.phone && isMe) setProp("phone", pd.phone);
            setProp("getTag", ()=>fakeUsername, false);
            setProp("getGlobalName", ()=>fakeGlobal, false);
            setProp("hasUniqueUsername", ()=>true, false);
            setProp("isPomelo", ()=>true, false);
            setProp("hasHadPomelo", ()=>true, false);
            setProp("toString", ()=>fakeDisplay, false);
            if (pd.createdAt) setProp("createdAt", new Date(pd.createdAt + DATE_SUFFIX));
            if (pd.decorationAsset) {
                var decoration = {
                    asset: pd.decorationAsset,
                    skuId: pd.decorationAsset
                };
                setProp("avatarDecoration", decoration);
                setProp("avatarDecorationData", decoration);
            }
            var nameplate = knownNameplate(pd.nameplate, isSavedHere(user.id));
            if (nameplate) setProp("collectibles", _object_spread_props(_object_spread({}, real.collectibles), {
                nameplate: _object_spread_props(_object_spread({}, nameplate), {
                    expiresAt: null
                })
            }));
            var nameStyle = knownNameStyle(pd.displayNameStyles);
            if (nameStyle) setProp("displayNameStyles", nameStyle);
            if (pd.appTag) {
                setProp("bot", true);
                setProp("isNonUserBot", ()=>true, false);
            }
            var flags = pd.badgeFlags != null && pd.badgeFlags > 0 ? pd.badgeFlags : void 0;
            setProp("publicFlags", flags !== null && flags !== void 0 ? flags : real.publicFlags);
            setProp("flags", flags !== null && flags !== void 0 ? flags : real.flags);
            if (wantsNitroLook(pd)) {
                setProp("premiumSince", nitroSinceDate(pd));
                var _pd_boostMonths;
                var boost = (_pd_boostMonths = pd.boostMonths) !== null && _pd_boostMonths !== void 0 ? _pd_boostMonths : -1;
                var _BOOST_MONTHS_boost;
                setProp("premiumGuildSince", boost >= 0 ? monthsAgo((_BOOST_MONTHS_boost = BOOST_MONTHS[boost]) !== null && _BOOST_MONTHS_boost !== void 0 ? _BOOST_MONTHS_boost : 1) : null);
            } else if (pd.nitro === false) {
                setProp("premiumType", null);
                setProp("premiumSince", null);
                setProp("premiumGuildSince", null);
            }
            if (fakeCache.size > 250) fakeCache.clear();
            fakeCache.set(user.id, {
                v: dataVersion(),
                src: user,
                fake: clone
            });
            return clone;
        } catch (e) {
            return user;
        } finally{
            building.delete(user);
        }
    }
    function shownName(user, pd, isMe) {
        if (isMe && pd.globalName) return pd.globalName;
        if (pd.username && !(user === null || user === void 0 ? void 0 : user.globalName)) return pd.username;
        return void 0;
    }
    var BANNER_MARKER = "sycord_custom_banner";
    function hookProfile(profile, userId) {
        if (!profile || !userId) return profile;
        var pd = getProfileDataFor(userId);
        if (!pd) return profile;
        try {
            var merged = {};
            if (pd.bio) merged.bio = pd.bio;
            if (pd.pronouns) merged.pronouns = pd.pronouns;
            if (pd.accentColor != null) merged.accentColor = pd.accentColor;
            if (pd.banner) {
                merged.banner = BANNER_MARKER;
                merged.premiumType = 2;
            }
            if (pd.decorationAsset) {
                var decoration = {
                    asset: pd.decorationAsset,
                    skuId: pd.decorationAsset
                };
                merged.avatarDecoration = decoration;
                merged.avatarDecorationData = decoration;
            }
            if (pd.profileEffectId) {
                merged.profileEffectId = pd.profileEffectId;
                merged.profileEffect = {
                    expireAt: null,
                    skuId: pd.profileEffectId
                };
                var _merged_premiumType;
                (_merged_premiumType = merged.premiumType) !== null && _merged_premiumType !== void 0 ? _merged_premiumType : merged.premiumType = 2;
            }
            if (pd.profileFrameId) {
                merged.profileFrame = {
                    expiresAt: null,
                    skuId: pd.profileFrameId
                };
                var _merged_premiumType1;
                (_merged_premiumType1 = merged.premiumType) !== null && _merged_premiumType1 !== void 0 ? _merged_premiumType1 : merged.premiumType = 2;
            }
            if (wantsNitroLook(pd)) {
                merged.premiumType = 2;
                var _pd_accentColor2;
                if (pd.accentColor != null) merged.themeColors = [
                    pd.accentColor,
                    (_pd_accentColor2 = pd.accentColor2) !== null && _pd_accentColor2 !== void 0 ? _pd_accentColor2 : pd.accentColor
                ];
                merged.premiumSince = nitroSinceDate(pd);
                var _pd_boostMonths;
                var boost = (_pd_boostMonths = pd.boostMonths) !== null && _pd_boostMonths !== void 0 ? _pd_boostMonths : -1;
                var _BOOST_MONTHS_boost;
                merged.premiumGuildSince = boost >= 0 ? monthsAgo((_BOOST_MONTHS_boost = BOOST_MONTHS[boost]) !== null && _BOOST_MONTHS_boost !== void 0 ? _BOOST_MONTHS_boost : 1) : null;
            } else if (pd.nitro === false) {
                var _profile_premiumType;
                merged.premiumType = (_profile_premiumType = profile.premiumType) !== null && _profile_premiumType !== void 0 ? _profile_premiumType : null;
                var _profile_premiumSince;
                merged.premiumSince = (_profile_premiumSince = profile.premiumSince) !== null && _profile_premiumSince !== void 0 ? _profile_premiumSince : null;
                var _profile_premiumGuildSince;
                merged.premiumGuildSince = (_profile_premiumGuildSince = profile.premiumGuildSince) !== null && _profile_premiumGuildSince !== void 0 ? _profile_premiumGuildSince : null;
            }
            if (hasCustomBadgesConfigured(pd)) {
                merged.badges = [];
                if (pd.badgeFlags != null && pd.badgeFlags > 0) merged.publicFlags = pd.badgeFlags;
            }
            return mergeRecord(profile, merged, "".concat(userId, ":").concat(dataVersion()));
        } catch (e) {
            return profile;
        }
    }
    var plugin = definePlugin({
        id: "sycord.custom-profile",
        name: "CustomProfile",
        description: tx("Visually customize your Discord profile (username, PFP, banner, badges, bio...). Other Sycord users see it too."),
        popular: 1,
        icon: "UserCircleIcon",
        tags: [
            "Appearance",
            "Customisation"
        ],
        settings: {
            button: {
                type: "select",
                label: tx("Chat bar button"),
                default: "right",
                options: BUTTON_OPTIONS
            },
            showOthers: {
                type: "boolean",
                label: tx("Show the profiles other Sycord users made with CustomProfile"),
                default: true
            }
        },
        SettingsComponent: OpenButton,
        start (_0) {
            return _async_to_generator(function*(param) {
                var _loop = function(key1) {
                    if (typeof (accounts2 === null || accounts2 === void 0 ? void 0 : accounts2[key1]) !== "function") return "continue";
                    var lastRaw = void 0, lastPatched = void 0, lastV = -1;
                    cleanup(after(key1, accounts2, (_, list)=>{
                        if (!Array.isArray(list)) return list;
                        if (list === lastRaw && lastV === dataVersion() && lastPatched) return lastPatched;
                        lastRaw = list;
                        lastV = dataVersion();
                        lastPatched = list.map((u)=>(u === null || u === void 0 ? void 0 : u.id) && getProfileDataFor(u.id) ? fakeUser(u, true) : u);
                        return lastPatched;
                    }));
                };
                var { store: store2, cleanup, logger: logger2 } = param;
                var _moduleAt, _DisplayProfile_prototype;
                yield loadSaved();
                syncFromStorage();
                var legacy = store2;
                var LEGACY = {
                    displayName: "globalName",
                    avatarUrl: "avatar",
                    bannerUrl: "banner",
                    pronouns: "pronouns",
                    bio: "bio"
                };
                var migrate = ()=>{
                    var _saved_accounts;
                    var me2 = myId();
                    if (!me2) return false;
                    var data = {};
                    for (var [from, to] of Object.entries(LEGACY))if (typeof legacy[from] === "string" && legacy[from].trim()) data[to] = legacy[from].trim();
                    if (Object.keys(data).length && !((_saved_accounts = saved.accounts) === null || _saved_accounts === void 0 ? void 0 : _saved_accounts[me2])) saveAccount(me2, data);
                    for (var from1 of Object.keys(LEGACY))if (from1 in legacy) delete legacy[from1];
                    return true;
                };
                var users = getStore("UserStore");
                if (typeof (users === null || users === void 0 ? void 0 : users.getCurrentUser) !== "function") throw new Error("Discord's user store wasn't found");
                var optional = (what, fn)=>{
                    try {
                        fn();
                    } catch (e) {
                        logger2.warn("".concat(what, " couldn't be set up, the rest of the profile still works"), e);
                    }
                };
                var lastReal, lastFake, lastVersion = -1;
                cleanup(after("getCurrentUser", users, (_, raw)=>{
                    if (!raw) return raw;
                    var _raw___cp_origUser;
                    var real = raw.__cp_isClone ? (_raw___cp_origUser = raw.__cp_origUser) !== null && _raw___cp_origUser !== void 0 ? _raw___cp_origUser : raw : raw;
                    if (real === lastReal && lastVersion === dataVersion() && lastFake) return lastFake;
                    lastReal = real;
                    lastVersion = dataVersion();
                    lastFake = userIfStaffWorks(fakeUser(real, true), real);
                    return lastFake;
                }));
                if (typeof users.getUser === "function") cleanup(after("getUser", users, (param, user)=>{
                    var [id] = param;
                    if (!user || !getProfileDataFor(id)) return user;
                    return userIfStaffWorks(fakeUser(user, id === myId()), user);
                }));
                var _findByProps;
                var names = (_findByProps = findByProps("useName", "getGlobalName")) !== null && _findByProps !== void 0 ? _findByProps : findByProps("getUserTag", "getGlobalName");
                var nameOf = (user, name)=>{
                    var pd = (user === null || user === void 0 ? void 0 : user.id) && getProfileDataFor(user.id);
                    var _shownName;
                    return pd ? (_shownName = shownName(user, pd, user.id === myId())) !== null && _shownName !== void 0 ? _shownName : name : name;
                };
                for (var key of [
                    "getName",
                    "useName"
                ]){
                    if (typeof (names === null || names === void 0 ? void 0 : names[key]) === "function") cleanup(after(key, names, (param, name)=>{
                        var [user] = param;
                        return nameOf(user, name);
                    }));
                }
                if (typeof (names === null || names === void 0 ? void 0 : names.getGlobalName) === "function") cleanup(after("getGlobalName", names, (param, name)=>{
                    var [user] = param;
                    var pd = (user === null || user === void 0 ? void 0 : user.id) === myId() && getProfileDataFor(user.id);
                    return pd && pd.globalName || name;
                }));
                if (typeof (names === null || names === void 0 ? void 0 : names.getUserTag) === "function") cleanup(after("getUserTag", names, (param, tag)=>{
                    var [user] = param;
                    var pd = (user === null || user === void 0 ? void 0 : user.id) && getProfileDataFor(user.id);
                    return pd && pd.username || tag;
                }));
                var profiles = getStore("UserProfileStore");
                if (typeof (profiles === null || profiles === void 0 ? void 0 : profiles.getUserProfile) === "function") cleanup(after("getUserProfile", profiles, (param, profile)=>{
                    var [id] = param;
                    return hookProfile(profile, id);
                }));
                if (typeof (profiles === null || profiles === void 0 ? void 0 : profiles.getGuildMemberProfile) === "function") cleanup(after("getGuildMemberProfile", profiles, (param, profile)=>{
                    var [id] = param;
                    return hookProfile(profile, id);
                }));
                var avatarOf2 = (user)=>{
                    var _getProfileDataFor;
                    var _user_id;
                    return sizedPicture((_getProfileDataFor = getProfileDataFor((_user_id = user === null || user === void 0 ? void 0 : user.id) !== null && _user_id !== void 0 ? _user_id : user === null || user === void 0 ? void 0 : user.userId)) === null || _getProfileDataFor === void 0 ? void 0 : _getProfileDataFor.avatar, 512, 512);
                };
                var _findByProps1;
                var icons = (_findByProps1 = findByProps("getUserAvatarURL", "getUserAvatarSource")) !== null && _findByProps1 !== void 0 ? _findByProps1 : findByProps("getUserAvatarURL");
                if (typeof (icons === null || icons === void 0 ? void 0 : icons.getUserAvatarURL) === "function") cleanup(after("getUserAvatarURL", icons, (param, url)=>{
                    var [user] = param;
                    var _avatarOf2;
                    return (_avatarOf2 = avatarOf2(user)) !== null && _avatarOf2 !== void 0 ? _avatarOf2 : url;
                }));
                if (typeof (icons === null || icons === void 0 ? void 0 : icons.getUserAvatarSource) === "function") cleanup(after("getUserAvatarSource", icons, (param, source)=>{
                    var [user] = param;
                    var url = avatarOf2(user);
                    return url ? {
                        uri: url
                    } : source;
                }));
                var patchUserProto = (proto)=>{
                    if (typeof (proto === null || proto === void 0 ? void 0 : proto.getAvatarURL) === "function") cleanup(after("getAvatarURL", proto, function(_, url) {
                        var _avatarOf2;
                        return (_avatarOf2 = avatarOf2(this)) !== null && _avatarOf2 !== void 0 ? _avatarOf2 : url;
                    }));
                    if (typeof (proto === null || proto === void 0 ? void 0 : proto.getAvatarSource) === "function") cleanup(after("getAvatarSource", proto, function(_, source) {
                        var url = avatarOf2(this);
                        return url ? {
                            uri: url
                        } : source;
                    }));
                };
                var me = users.getCurrentUser();
                var _me___cp_origUser;
                if (me) patchUserProto(Object.getPrototypeOf((_me___cp_origUser = me.__cp_origUser) !== null && _me___cp_origUser !== void 0 ? _me___cp_origUser : me));
                else {
                    var unsubscribe = subscribe("CONNECTION_OPEN", ()=>{
                        unsubscribe();
                        var user = users.getCurrentUser();
                        var _user___cp_origUser;
                        if (user) patchUserProto(Object.getPrototypeOf((_user___cp_origUser = user.__cp_origUser) !== null && _user___cp_origUser !== void 0 ? _user___cp_origUser : user));
                    });
                    cleanup(unsubscribe);
                }
                var bannerOf = (id)=>{
                    var _getProfileDataFor;
                    return sizedPicture((_getProfileDataFor = getProfileDataFor(id)) === null || _getProfileDataFor === void 0 ? void 0 : _getProfileDataFor.banner, 1200, 480);
                };
                var banners = findByProps("getUserBannerURL");
                if (typeof (banners === null || banners === void 0 ? void 0 : banners.getUserBannerURL) === "function") cleanup(after("getUserBannerURL", banners, (param, url)=>{
                    var [arg] = param;
                    var _arg_id, _bannerOf;
                    return (_bannerOf = bannerOf((_arg_id = arg === null || arg === void 0 ? void 0 : arg.id) !== null && _arg_id !== void 0 ? _arg_id : arg === null || arg === void 0 ? void 0 : arg.userId)) !== null && _bannerOf !== void 0 ? _bannerOf : url;
                }));
                var DisplayProfile = (_moduleAt = moduleAt("modules/user_profile/DisplayProfile.tsx")) === null || _moduleAt === void 0 ? void 0 : _moduleAt.default;
                if (typeof (DisplayProfile === null || DisplayProfile === void 0 ? void 0 : (_DisplayProfile_prototype = DisplayProfile.prototype) === null || _DisplayProfile_prototype === void 0 ? void 0 : _DisplayProfile_prototype.getBannerURL) === "function") cleanup(after("getBannerURL", DisplayProfile.prototype, function(_, url) {
                    var _this;
                    var _bannerOf;
                    return (_bannerOf = bannerOf((_this = this) === null || _this === void 0 ? void 0 : _this.userId)) !== null && _bannerOf !== void 0 ? _bannerOf : url;
                }));
                var decorations = findByProps("getAvatarDecorationURL");
                if (typeof (decorations === null || decorations === void 0 ? void 0 : decorations.getAvatarDecorationURL) === "function") cleanup(instead("getAvatarDecorationURL", decorations, function(args, original) {
                    var _getProfileDataFor, _opts_avatarDecoration;
                    var opts = args[0];
                    var custom = (_getProfileDataFor = getProfileDataFor(opts === null || opts === void 0 ? void 0 : opts.userId)) === null || _getProfileDataFor === void 0 ? void 0 : _getProfileDataFor.decorationAsset;
                    if (typeof custom === "string" && custom) return getDecorationUrl(custom, custom.startsWith("a_"));
                    var asset = opts === null || opts === void 0 ? void 0 : (_opts_avatarDecoration = opts.avatarDecoration) === null || _opts_avatarDecoration === void 0 ? void 0 : _opts_avatarDecoration.asset;
                    if (typeof asset === "string" && (OUR_DECORATIONS.has(asset) || SHOP_SKU.test(asset))) return getDecorationUrl(asset);
                    return original.apply(this, args);
                }));
                var snowflakes = findByProps("extractTimestamp");
                if (typeof (snowflakes === null || snowflakes === void 0 ? void 0 : snowflakes.extractTimestamp) === "function") cleanup(instead("extractTimestamp", snowflakes, function(args, original) {
                    var _getProfileDataFor;
                    var id = myId();
                    var createdAt = args[0] === id ? (_getProfileDataFor = getProfileDataFor(id)) === null || _getProfileDataFor === void 0 ? void 0 : _getProfileDataFor.createdAt : void 0;
                    return createdAt ? new Date(createdAt + DATE_SUFFIX).getTime() : original.apply(this, args);
                }));
                var accounts2 = getStore("MultiAccountStore");
                for (var key1 of [
                    "getUsers",
                    "getValidUsers"
                ])_loop(key1);
                optional("Names and avatars in the chat", ()=>cleanup(onMessageRow("custom-profile", (row, message)=>{
                        var author = message === null || message === void 0 ? void 0 : message.author;
                        var pd = (author === null || author === void 0 ? void 0 : author.id) && getProfileDataFor(author.id);
                        if (!pd) return;
                        var _author___cp_origUser;
                        var real = (_author___cp_origUser = author.__cp_origUser) !== null && _author___cp_origUser !== void 0 ? _author___cp_origUser : author;
                        var name = shownName(real, pd, author.id === myId());
                        if (name && typeof row.username === "string" && row.username === (real.globalName || real.username)) row.username = name;
                        if (pd.avatar && typeof row.avatarURL === "string") row.avatarURL = sizedPicture(pd.avatar, 128, 128);
                    }, RowOrder.REPLACE)));
                optional("The APP tag in the chat", ()=>{
                    var _RowManager_prototype;
                    var RowManager = findByName("RowManager");
                    if (typeof (RowManager === null || RowManager === void 0 ? void 0 : (_RowManager_prototype = RowManager.prototype) === null || _RowManager_prototype === void 0 ? void 0 : _RowManager_prototype.generate) !== "function") throw new Error("Discord's message rows weren't found");
                    cleanup(before("generate", RowManager.prototype, (args)=>{
                        var options2 = args === null || args === void 0 ? void 0 : args[0];
                        if (!(options2 === null || options2 === void 0 ? void 0 : options2.message)) return;
                        var message = withAppTag(options2.message);
                        return message === options2.message ? void 0 : [
                            _object_spread_props(_object_spread({}, options2), {
                                message
                            }),
                            ...args.slice(1)
                        ];
                    }));
                });
                var refreshBadges = ()=>optional("Badges", ()=>{
                        var id = myId();
                        var pd = getProfileDataFor(id);
                        setManagedBadges(pd ? buildBadges(pd, t) : []);
                    });
                optional("Badges", ()=>{
                    cleanup(startBadgeManagement({
                        currentUser: myId,
                        saveLayout: (layout2)=>{
                            var id = myId();
                            if (id) saveLayout2(id, layout2);
                        }
                    }));
                    setBadgeLayout(layoutOf(myId()));
                    refreshBadges();
                    cleanup(extendProfileBadges("custom-profile", (userId, badges)=>{
                        var pd = getProfileDataFor(userId);
                        if (!pd || !hasCustomBadgesConfigured(pd)) return badges;
                        var isMe = userId === myId();
                        var ours = buildBadges(pd, t).map((b2)=>linkedBadge(isMe ? profileBadgeId(b2.key) : "".concat(profileBadgeId(b2.key), "_").concat(userId), b2.label, b2.icon));
                        var others = badges.filter((b2)=>isPluginBadge(b2) && !String(b2.id).startsWith(PROFILE_ID_PREFIX));
                        return [
                            ...isMe ? applyLayout(ours) : ours,
                            ...others
                        ];
                    }));
                });
                var redraw = ()=>{
                    fakeCache.clear();
                    lastFake = void 0;
                    for (var name of [
                        "UserStore",
                        "UserProfileStore",
                        "MultiAccountStore"
                    ]){
                        try {
                            var _getStore_emitChange, _getStore;
                            (_getStore = getStore(name)) === null || _getStore === void 0 ? void 0 : (_getStore_emitChange = _getStore.emitChange) === null || _getStore_emitChange === void 0 ? void 0 : _getStore_emitChange.call(_getStore);
                        } catch (e) {}
                    }
                    refreshBadges();
                    redrawChannel();
                };
                setChangeHandler(redraw);
                cleanup(()=>{
                    setChangeHandler(()=>{});
                    fakeCache.clear();
                }, subscribe("CONNECTION_OPEN", ()=>{
                    if (!migrate()) logger2.warn("Logged in, but the account wasn't known yet");
                    syncFromStorage();
                    setBadgeLayout(layoutOf(myId()));
                    redraw();
                }));
                if (migrate()) redraw();
                var sharedRedraw;
                var changedUsers = /* @__PURE__ */ new Set();
                var onSharedProfilesChanged = (userIds)=>{
                    for (var id of userIds){
                        fakeCache.delete(id);
                        changedUsers.add(id);
                    }
                    bumpDataVersion();
                    sharedRedraw !== null && sharedRedraw !== void 0 ? sharedRedraw : sharedRedraw = setTimeout(()=>{
                        sharedRedraw = void 0;
                        var ids = new Set(changedUsers);
                        changedUsers.clear();
                        for (var name of [
                            "UserStore",
                            "UserProfileStore"
                        ]){
                            try {
                                var _getStore_emitChange, _getStore;
                                (_getStore = getStore(name)) === null || _getStore === void 0 ? void 0 : (_getStore_emitChange = _getStore.emitChange) === null || _getStore_emitChange === void 0 ? void 0 : _getStore_emitChange.call(_getStore);
                            } catch (e) {}
                        }
                        var channelId = currentChannelId();
                        if (channelId && (!ids.size || loadedMessages(channelId).slice(-60).some((m)=>{
                            var _m_author;
                            return ids.has(m === null || m === void 0 ? void 0 : (_m_author = m.author) === null || _m_author === void 0 ? void 0 : _m_author.id);
                        }))) redrawChannel();
                    }, 250);
                };
                setSharedProfiles((userId)=>store2.showOthers ? getSharedProfile(userId) : null);
                var share = ()=>optional("Shared profiles", ()=>{
                        startSharing(onSharedProfilesChanged, {
                            read: !!store2.showOthers,
                            mine: currentSharable,
                            offer: (id)=>(init_publish(), __toCommonJS(publish_exports)).offerToShare(id),
                            logger: logger2
                        }).catch((e)=>logger2.warn("Shared profiles couldn't be loaded", e));
                    });
                share();
                cleanup(onSettingChange(store2, (key)=>{
                    if (key !== "showOthers") return;
                    share();
                    onSharedProfilesChanged([]);
                }), ()=>{
                    setSharedProfiles(()=>null);
                    stopSharing();
                    clearTimeout(sharedRedraw);
                    sharedRedraw = void 0;
                    bumpDataVersion();
                });
                optional("The chat bar button", ()=>cleanup(addChatButton({
                        key: "custom-profile",
                        side: ()=>store2.button,
                        render: ()=>{
                            var ActionButton = getChatInputActionButton();
                            var Icon = generatedIcon("PencilIcon");
                            return ActionButton && Icon ? /* @__PURE__ */ jsx(ActionButton, {
                                accessibilityLabel: t("Custom Profile"),
                                IconComponent: Icon,
                                onPress: ()=>{
                                    try {
                                        openEditor();
                                    } catch (e) {
                                        toastError(e);
                                    }
                                }
                            }) : null;
                        }
                    }), addToolboxAction("custom-profile", {
                        label: ()=>t("Open Custom Profile"),
                        icon: "PencilIcon",
                        run: ()=>openEditor()
                    })));
            }).apply(this, arguments);
        }
    });
    var customProfile_default = plugin;
    // src/index.tsx
    init_publish();
    init_store();
    init_jsx();
    var BUILD = "build 2026-12-17 a";
    var cleanups = [];
    var store = vendetta.plugin.storage;
    var _store_key;
    for (var [key, def] of Object.entries(customProfile_default.settings))(_store_key = store[key]) !== null && _store_key !== void 0 ? _store_key : store[key] = def.default;
    customProfile_default.store = store;
    var stop = ()=>cleanups.splice(0).reverse().forEach((fn)=>{
            try {
                fn();
            } catch (e) {
                vendetta.logger.error("cleanup failed", e);
            }
        });
    function Settings() {
        vendetta.storage.useProxy(store);
        var Open = customProfile_default.SettingsComponent;
        var [, redraw] = useState(0);
        var [problem, setProblem] = useState("");
        var appTag = false;
        try {
            var _myId;
            appTag = !!accountData((_myId = myId()) !== null && _myId !== void 0 ? _myId : "").appTag;
        } catch (e) {}
        var toggleAppTag = (value)=>{
            var id = myId();
            if (!id) return setProblem("No account is signed in yet. Open Discord's chat once and try again.");
            try {
                setProblem("");
                saveAccount(id, _object_spread_props(_object_spread({}, accountData(id)), {
                    appTag: value
                }));
                redraw((n)=>n + 1);
                var mine = currentSharable();
                if ((mine === null || mine === void 0 ? void 0 : mine.id) === id) shareMyProfile(id, mine.data).catch((e)=>vendetta.logger.error("CustomProfile+ couldn't share the profile", e));
            } catch (e) {
                var _e_message;
                setProblem(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
            }
        };
        return /* @__PURE__ */ jsx(ScrollView, {
            contentContainerStyle: {
                padding: 16
            },
            children: /* @__PURE__ */ jsxs(Stack, {
                spacing: 16,
                children: [
                    /* @__PURE__ */ jsxs(TableRowGroup, {
                        title: "Tags (".concat(BUILD, ")"),
                        children: [
                            /* @__PURE__ */ jsx(TableSwitchRow, {
                                label: "Show APP tag",
                                subLabel: "An APP tag next to your name in the chat and on your profile. People using this plugin see it too",
                                value: appTag,
                                onValueChange: toggleAppTag
                            }),
                            problem ? /* @__PURE__ */ jsx(TableRow, {
                                label: problem
                            }) : null
                        ]
                    }),
                    /* @__PURE__ */ jsx(TableRowGroup, {
                        title: "CustomProfile+",
                        children: /* @__PURE__ */ jsx(TableSwitchRow, {
                            label: "Show other people's shared profiles",
                            value: !!store.showOthers,
                            onValueChange: (v)=>store.showOthers = v
                        })
                    }),
                    /* @__PURE__ */ jsx(TableRowGroup, {
                        title: "Chat bar button",
                        children: [
                            [
                                "Hidden",
                                "none"
                            ],
                            [
                                "Left of the message box",
                                "left"
                            ],
                            [
                                "Right of the message box",
                                "right"
                            ]
                        ].map((param)=>{
                            var [label, value] = param;
                            return /* @__PURE__ */ jsx(TableRow, {
                                label,
                                trailing: store.button === value ? /* @__PURE__ */ jsx(Text2, {
                                    style: {
                                        color: "#23a55a",
                                        fontSize: 18,
                                        fontWeight: "700"
                                    },
                                    children: "\u2713"
                                }) : void 0,
                                onPress: ()=>store.button = value
                            }, value);
                        })
                    }),
                    /* @__PURE__ */ jsx(Open, {
                        store
                    })
                ]
            })
        });
    }
    var Guard = /*#__PURE__*/ function(Component) {
        "use strict";
        _inherits(Guard, Component);
        function Guard() {
            _class_call_check(this, Guard);
            var _this;
            _this = _call_super(this, Guard, arguments);
            __publicField(_this, "state", {
                error: null
            });
            return _this;
        }
        _create_class(Guard, [
            {
                key: "render",
                value: function render() {
                    var { error } = this.state;
                    if (!error) return this.props.children;
                    var _error_name, _error_message, _error_stack;
                    var text2 = "".concat((_error_name = error === null || error === void 0 ? void 0 : error.name) !== null && _error_name !== void 0 ? _error_name : "Error", ": ").concat((_error_message = error === null || error === void 0 ? void 0 : error.message) !== null && _error_message !== void 0 ? _error_message : error, "\n\n").concat(String((_error_stack = error === null || error === void 0 ? void 0 : error.stack) !== null && _error_stack !== void 0 ? _error_stack : "").split("\n").slice(0, 12).join("\n"));
                    return /* @__PURE__ */ jsxs(ScrollView, {
                        contentContainerStyle: {
                            padding: 16
                        },
                        children: [
                            /* @__PURE__ */ jsx(Text2, {
                                style: {
                                    color: "#f2f3f5",
                                    fontSize: 18,
                                    fontWeight: "700",
                                    marginBottom: 8
                                },
                                children: "CustomProfile+'s settings hit a problem (".concat(BUILD, ")")
                            }),
                            /* @__PURE__ */ jsx(Text2, {
                                selectable: true,
                                style: {
                                    color: "#dbdee1",
                                    fontSize: 12
                                },
                                children: text2
                            }),
                            /* @__PURE__ */ jsx(Text2, {
                                onPress: ()=>this.setState({
                                        error: null
                                    }),
                                style: {
                                    color: "#5865f2",
                                    fontSize: 16,
                                    marginTop: 16
                                },
                                children: "Open the settings again"
                            })
                        ]
                    });
                }
            }
        ], [
            {
                key: "getDerivedStateFromError",
                value: function getDerivedStateFromError(error) {
                    return {
                        error
                    };
                }
            }
        ]);
        return Guard;
    }(Component);
    var SettingsScreen = ()=>{
        var View2 = Guard;
        return /* @__PURE__ */ jsx(View2, {
            children: /* @__PURE__ */ jsx(Settings, {})
        });
    };
    var index_default = {
        onLoad () {
            Promise.resolve(customProfile_default.start({
                store,
                logger: vendetta.logger,
                cleanup: function() {
                    for(var _len = arguments.length, fns = new Array(_len), _key = 0; _key < _len; _key++){
                        fns[_key] = arguments[_key];
                    }
                    return void cleanups.push(...fns.filter((f)=>typeof f === "function"));
                }
            })).catch((e)=>{
                vendetta.logger.error("CustomProfile+ didn't start", e);
                stop();
            });
        },
        onUnload () {
            var _customProfile_default_stop;
            (_customProfile_default_stop = customProfile_default.stop) === null || _customProfile_default_stop === void 0 ? void 0 : _customProfile_default_stop.call(customProfile_default, {
                store
            });
            stop();
        },
        settings: SettingsScreen
    };
    return __toCommonJS(index_exports);
})();

return customProfile;})()