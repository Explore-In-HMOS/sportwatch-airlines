# Airlines Spot Watch

SportWatch app that shows a trip: a start page, a flight list, flight details, and a two-page boarding pass with seat, gate, boarding time and a QR code. The data is mock data in the repo; a Wear Engine handler for receiving flights from a phone is included but not connected to any page. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `config.json`, FA model (`apiType: faMode`) |
| Language | JavaScript with HML and CSS (lite JS framework). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | HarmonyOS 4.0.0(10) compatible, 6.0.0(20) target (`build-profile.json5`) |
| System modules | `@ohos.router`; `@system.file` and `@system.wearengine` only in `pages/wearenginesdk/` |
| Permissions | None |
| Supported devices | Huawei Watch GT 4/5/6, GT 4/5/6 Pro, Watch Fit 3/4/Pro, Watch D2, Watch Ultimate (README) |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | Bundle name, device type, page list |
| `entry/src/main/js/MainAbility/pages/index/` | Start page with "View All" |
| `entry/src/main/js/MainAbility/pages/flightStatus/` | Flight list |
| `entry/src/main/js/MainAbility/pages/flightDetail/` | Route, times, status color, gate |
| `entry/src/main/js/MainAbility/pages/boardingPage/` | Swiper with pass details and the `qrcode` component |
| `entry/src/main/js/MainAbility/common/services/mockData.js` | `mockFlights` and `mockFlightTickets` |
| `entry/src/main/js/MainAbility/common/services/mockDataServices.js` | `getFlight`, `getFlightTicket` lookups by flight id |
| `entry/src/main/js/MainAbility/pages/wearenginesdk/wearEngineHandler.js` | Phone link: ping, receive a JSON file, cache it, send messages. Unused |
| `entry/src/main/js/MainAbility/pages/wearenginesdk/wearengine.js` | Vendored Huawei Wear Engine SDK file (Apache-2.0 header); do not edit |
| `entry/src/main/js/MainAbility/i18n/` | UI strings; `zh-CN.json` has only the template keys |

## Before it runs

- The mock flow needs nothing.
- To use the phone link, call `initialize()` of `wearEngineHandler.js` from a page and replace `mobile-bundle-name` and `mobile-fingerprint` in its constructor with the phone app's package name and signing fingerprint. A matching phone app is not part of this repo.

## Data flow

- Pages pass only `flightId` through `router.replace` params; each page looks up the rest in `onInit`.
- Navigation uses `replace`, so there is no back stack.
- A ticket without `qrCode` means "not checked in": the boarding page shows the empty state. Flight 4 is that case, and it has no `gate` either.
- Boarding time is departure minus 30 minutes. Dates are local ISO strings without a time zone.
- The phone file must be JSON with `flights` and `tickets` arrays; it is saved to `internal://cache/flight_data_local.json`.

## Build and run

1. Open the repository root in DevEco Studio 6.0 or later and let it sync.
2. Signing: `signingConfigs` in `build-profile.json5` is empty on purpose. Use File > Project Structure > Signing Configs > Automatically generate signature, or a manual profile with the watch UDID.
3. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools.
4. Run on the SportWatch emulator or a physical device. Signing and device setup: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).

## Conventions

- Lite JS only: no `@kit.*` imports, no ArkUI components.
- Keep flight ids in `mockFlights` and `flightId` in `mockFlightTickets` in sync.
- Add new strings to both i18n files.
- Write "SportWatch" in this repo, not "Lite Wearable". Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", never "HarmonyOS NEXT" or "Harmony OS", in code, strings and docs.
- The first line of `README.md` is the catalog index note; keep it first.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
