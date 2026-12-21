# Bhavesh Bhosale

**Diploma in Electronics and Telecommunication Engineering · Government Polytechnic, Nashik · Expected 2028**

I build PCB test tools, debug I²C sensors on STM32 boards and tune drone controllers in ROS 2 simulations. I’m looking for **internships in embedded firmware, hardware testing or robotics**.

[![Connect on LinkedIn](https://img.shields.io/badge/Connect_on_LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/bhavesh-bhosale-45100a397/)

[Download the PCB demo](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/archive/refs/heads/main.zip) · [View the source](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/blob/main/lab.html) · [Inspect the tests](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/blob/main/test.js)

## Selected work

| Project | My contribution | Evidence |
| --- | --- | --- |
| **R5 PCB tester** | Designed a probe fixture and modelled how the tester classifies unreliable readings | CAD fit checks and a runnable JavaScript simulation |
| **STM32 sensor diagnostics** | Checked I²C addresses and chip identities separately | BMP280 identified on the bench, IMU detection unresolved |
| **e-Yantra Khojo-Drone** | Worked on flight control and LQR tuning for Team 1863 | Traced interrupted waypoint runs in MuJoCo to stale marker updates |

## R5 PCB tester

A spring probe can miss its pad and make a good board look faulty. My design pairs electrical checks with a moving thermal camera. The software model asks whether the reading is trustworthy before it judges the board.

### Try the experiment

Extract the [ZIP](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/archive/refs/heads/main.zip) and open `lab.html` in a browser. No installation or hardware is required.

| Action | Expected result | Reason |
| --- | --- | --- |
| Open the demo | **PASS** | All readings are within the example limits |
| Select **Overcurrent** | **FAIL** | 720 mA exceeds the 500 mA limit |
| Select **Hotspot** | **FAIL** | Current returns to 180 mA and temperature rises to 83 °C |
| Clear **Probe contact** | **RESEAT** | The probe may have missed the pad |
| Restore contact and clear **Fresh sensor data** | **INVALID** | The readings are stale |
| Press **Stop**, then switch presets | **ABORT** | Only **Reset** clears the stop request |

The demo uses synthetic data and illustrative thresholds. It cannot control or protect a physical board.

Run `node test.js` with Node.js 18 or newer to check 18 decision cases and a sequence of control changes. The tests use the same JavaScript as the demo.

### Design notebook

| Revision | Engineering decision | Evidence and limits |
| --- | --- | --- |
| R4 · Fixture | Sliding jaws and a replaceable probe plate | The 12 probe centres matched the sample board pads in CAD. A new pad layout needs its own plate. |
| R5 · Motion | One NEMA 17 moves the camera, another moves the tray | A static fit check caught a cable exit overlapping the base. A relief cut cleared the overlap. Full travel still needs testing. |
| Next · Validation | Repeat the same test after removing and reseating the board | Compare readings on known-good and faulty samples before setting real limits. |

## Bench notes

**STM32 / Sensor bring-up**  
My scanner found a BMP280 at `0x76` and read chip ID `0x58`. The IMU did not return a valid identity at either expected address. I keep the bus scan and the identity check separate so I can see exactly which step failed.

**e-Yantra / Khojo-Drone · Flight control**  
While tuning the linear quadratic regulator (LQR), I observed that some waypoint runs stopped when the controller lost fresh position data. To separate tracking problems from missing feedback, I plan to plot the time since the last marker update alongside the distance to the target waypoint.
