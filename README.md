> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).
>
> **Catalog:** See this project with related samples on the [catalog website](https://explore-in-hmos.github.io/projects/sportwatch-airlines/), or [browse all samples](https://explore-in-hmos.github.io/). New here? Read the [introduction article](https://medium.com/huawei-developers/600-open-source-samples-for-building-harmonyos-apps-24bbb370caf6).

# Airlines Spot Watch
**Airlines Sport Watch** is a smartwatch application designed to help users quickly and effortlessly track their flight information. The app presents the entire flight journey in a simple and intuitive flow, allowing users to access critical details with minimal interaction.
On the main screen, users can tap the “View All” button to navigate to the Flight Status page, where all their flights are displayed in a list format with summary information.
By selecting a flight from the list, the user is taken to the Flight Details screen. This screen provides detailed information such as:
- Departure and destination
- Takeoff and landing times
- Flight number and date details
Below the flight details, the “View Boarding Pass” button allows the user to access their digital boarding pass. This screen displays:
- Gate
- Seat
- Boarding time
- A dynamically generated QR code
The QR code is ready to be used for fast access and verification at the airport.
With its clean interface and smartwatch-optimized design, Flight Status Watch App enables users to stay informed about their flights at a glance, even while on the move.

# Preview
<p align="left">
    <img src="screenshots/SS1.png" width="24%" />
    <img src="screenshots/SS2.png" width="24%" />
    <img src="screenshots/SS3.png" width="24%" />
    <img src="screenshots/SS4.png" width="24%" />
</p>

# Use Cases
1. The user opens the Flight Status Watch App on their smartwatch.
2. Taps the “View All” button on the main screen.
3. Views all available flights on the Flight Status page.
4. Selects a specific flight to open the flight details screen.
5. Reviews departure, destination, and timing information.
6. Taps the “View Boarding Pass” button.
7. Views the gate, seat, boarding time, and QR code.
8. Uses the smartwatch to complete the boarding process smoothly.

# Technology
## Stack
**Platform**: Huawei LiteOS (SportWatch)
**Language**: Javascript
**Framework**: Huawei SportWatch JS Framework
**Tools**: DevEco Studio 6.0.0  
**Libraries/Kits**:

    - `@ohos.router` (navigation)
    - `@system.wearengine` (communication)

# Directory Structure

```
└───main
    │   config.json
    ├───js
    │   └───MainAbility
    │       │   app.js
    │       ├───common
    │       │   ├───images
    │       │   │       fl_status.png
    │       │   │       fl_status_ellipse.png
    │       │   └───services
    │       │           mockData.js
    │       ├───i18n
    │       │       en-US.json
    │       │       zh-CN.json
    │       └───pages
    │           ├───boardingPage
    │           │       boardingPage.css
    │           │       boardingPage.hml
    │           │       boardingPage.js
    │           ├───flightDetail
    │           │       flightDetail.css
    │           │       flightDetail.hml
    │           │       flightDetail.js
    │           │
    │           ├───flightStatus
    │           │       flightStatus.css
    │           │       flightStatus.hml
    │           │       flightStatus.js
    │           │
    │           ├───index
    │           │       index.css
    │           │       index.hml
    │           │       index.js
    │           └───wearenginesdk
    │                   wearengine.js
    │                   wearEngineHandler.js
    └───resources
        └───base
            ├───element
            │       string.json
            └───media
                    icon.png
                    icon_small.png
```

# Constraints and Restrictions
## Supported Device
- Huawei Sport (Lite) Watch GT 4/5/6
- Huawei Sport (Lite) GT4/5/6 Pro
- Huawei Sport (Lite) Fit 3/4/Pro
- Huawei Sport (Lite) D2
- Huawei Sport (Lite) Ultimate

# License

**Airlines SportWatch** is distributed under the terms of the **MIT License**
See the [LICENSE](LICENSE) for more information.