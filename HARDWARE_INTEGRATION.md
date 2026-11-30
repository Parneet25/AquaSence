# HARDWARE_INTEGRATION.md - AquaSence IoT & Firmware Architecture

## 1. Physical Specifications & Sensing Subsystems
The AquaSence smart swimming wearable prototype encompasses:
1. **PPG Optical Biosensor**: Dual-wavelength (Green 525nm, Infrared 940nm) tailored for underwater skin contact and ambient light rejection.
2. **Hydrostatic Barometric Pressure Sensor**: High-precision piezoresistive element sealed to 5 ATM (50m depth rating).
3. **6-Axis Inertial Measurement Unit (IMU)**: Accelerometer and gyroscope tracking stroke turnover, glide duration, and prolonged motionless cessation.
4. **Mechanical Flotation Airbag**: Rapidly deployable polyurethane pouch powered by an internal replaceable 16g miniature CO2 canister.

## 2. RF Propagation Underwater & Physical Safeguards
**Physics Constraint**: 2.4 GHz radio frequency (Bluetooth / Wi-Fi) attenuates by approximately 10–20 dB per centimeter in freshwater, and even more rapidly in saltwater.
- **Surface Syncing**: Live telemetry is buffered in onboard SPI flash memory while submerged and automatically bursts packets to the companion smartphone or poolside gateway when the band breaks the surface.
- **Physical Override**: The emergency flotation trigger is a mechanical pull-pin with dual seals. It deploys **without needing any radio signal or web server communication**.

## 3. Web Bluetooth API Handshake (Browser Client)
For compatible Chromium browsers:
```javascript
const device = await navigator.bluetooth.requestDevice({
  filters: [{ services: ['0000180d-0000-1000-8000-00805f9b34fb'] }],
  optionalServices: ['battery_service', 'heart_rate']
});
```
When Web Bluetooth is unavailable on Safari iOS or unsupported browsers, the web application seamlessly coordinates via cloud telemetry or local MQTT gateways.
