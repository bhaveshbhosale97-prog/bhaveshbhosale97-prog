# Bhavesh Bhosale

**Electronics student · Government Polytechnic, Nashik**  
Embedded systems / PCB diagnostics / UAV flight control

I like the moment when a board answers on I²C but the part still doesn't work. It means I have a smaller question to solve.

[Try the PCB experiment](#try-the-pcb-experiment) · [Read my bench notes](#bench-notes) · [Explore the test cases](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/blob/main/test.js)

## Can a tester tell a bad contact from a bad board?

My **R5 PCB tester** pairs electrical checks with a moving thermal camera. A spring probe can miss its pad and make a good board look faulty. The first decision is whether the measurement can be trusted.

| Observation | Verdict | Next action |
| --- | --- | --- |
| Probe contact lost | RESEAT | Refit the board and repeat the contact check |
| Sensor data missing | INVALID | Check the measurement chain |
| Valid readings outside limits | FAIL | Record the first failing measurement |
| Stop requested | ABORT | End the run regardless of other readings |

### Try the PCB experiment

[Download the experiment as a ZIP](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/archive/refs/heads/main.zip), extract it and open [lab.html](https://github.com/bhaveshbhosale97-prog/bhaveshbhosale97-prog/blob/main/lab.html) in a browser. No board or dependencies required.

1. Select **Overcurrent**. The sample exceeds 500 mA.
2. Uncheck **Probe contact**. The verdict changes from FAIL to RESEAT because the measurement is unreliable.
3. Press **Stop**. ABORT takes priority. Reset to start again.

Run the same decision logic against the regression cases with Node.js 18 or newer.

~~~sh
node test.js
~~~

This is a software model with synthetic inputs. It does not power a board or implement hardware protection. The thresholds are examples for this exercise.

### Design notebook

| Revision | Engineering decision | Evidence and limits |
| --- | --- | --- |
| R4 · Fixture | Sliding jaws and a replaceable probe plate | The 12 probe centres matched the sample board pads in CAD. A new pad layout needs its own plate. |
| R5 · Motion | One NEMA 17 moves the camera, another moves the tray | A static fit check caught a cable exit overlapping the base. A relief cut cleared the overlap. Full travel still needs testing. |
| Next · Validation | Repeat the same test after removing and reseating the board | Compare readings on known-good and faulty samples before setting real limits. |

## Bench notes

**STM32 / Sensor bring-up**  
My scanner found a BMP280 at `0x76` and read chip ID `0x58`. The IMU did not return a valid identity at either expected address. I keep the bus scan and the identity check separate so I can see exactly which step failed.

**e-Yantra / Khojo-Drone**  
My role on the team was flight control and LQR tuning in ROS 2 and MuJoCo. Some waypoint runs stopped when marker updates went stale. My next comparison is to plot marker age alongside tracking error before changing controller gains.

---

I use this notebook to separate what I measured, what I simulated and what I still need to test.
