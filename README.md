# Raspberry Pi Reminder Dashboard 🚦

A Raspberry Pi dashboard built with Node.js, vanilla JavaScript, and Python GPIO control.

The dashboard displays reminders, events, and weather information in the browser, while also controlling a physical traffic light connected to the Raspberry Pi GPIO pins.

The traffic light changes colour based on reminder priority:

- 🔴 Red = high priority reminders
- 🟠 Amber = medium priority reminders
- 🟢 Green = low priority reminders only

---

# Features

- Reminder dashboard
- Persistent reminder storage using JSON
- Traffic light status API
- Physical GPIO traffic light integration
- Weather widget
- Event display
- Priority filtering
- Raspberry Pi auto-start services
- Remote development using VS Code Remote SSH

---

# Tech Stack

## Frontend

- HTML
- CSS
- Vanilla JavaScript

## Backend

- Node.js
- Custom HTTP server

## Hardware / GPIO

- Raspberry Pi 4
- Python
- gpiozero

## Process Management

- PM2
- systemd

---

# Project Structure

```text
/dashboard
├── server.js
├── script.js
├── style.css
├── index.html
├── reminders.json
├── events.json
├── trafficLight.js
├── trafficLightNode.js
├── traffic_light_status.py
├── tests/
├── package.json
└── README.md
```

---

# GPIO Pin Mapping

| Traffic Light | GPIO Pin |
| ------------- | -------- |
| Red           | GPIO22   |
| Amber         | GPIO27   |
| Green         | GPIO23   |

All LEDs are connected using resistors.

---

# Running the Project Manually

## Start the Node server

```bash
cd ~/dashboard
nodemon server.js
```

OR:

```bash
node server.js
```

---

## Start the Python traffic light controller

```bash
cd ~/dashboard
python3 traffic_light_status.py
```

---

# Accessing the Dashboard

Find the Raspberry Pi IP address:

```bash
hostname -I
```

Then open:

```text
http://YOUR-PI-IP:3000
```

---

# PM2 Setup

PM2 is used to keep the Node server running automatically.

## Install PM2

```bash
sudo npm install -g pm2
```

## Start the dashboard server

```bash
pm2 start server.js --name dashboard
```

## Save PM2 processes

```bash
pm2 save
```

## Enable PM2 startup on boot

```bash
pm2 startup
```

Run the additional command PM2 outputs.

---

# systemd Python Service

The Python traffic light controller is managed using systemd.

## Service location

```text
/etc/systemd/system/traffic-light.service
```

## Useful commands

### Reload services

```bash
sudo systemctl daemon-reload
```

### Enable service on boot

```bash
sudo systemctl enable traffic-light.service
```

### Start service

```bash
sudo systemctl start traffic-light.service
```

### Check service status

```bash
sudo systemctl status traffic-light.service
```

---

# Future Improvements

- Stable IP address
- Kiosk mode dashboard
- Better traffic light housing
- Touchscreen support
- Sound alerts
- Additional GPIO outputs
- Database storage
- Mobile responsive layout improvements

---

# Lessons Learned

This project involved learning:

- Raspberry Pi GPIO control
- Node.js backend development
- Remote development workflows
- SSH and networking
- Linux services and process management
- PM2
- systemd
- Hardware/software integration
- Debugging real-world networking issues

---

# Notes

This project was built incrementally with a focus on understanding concepts.

A surprising amount of time was spent learning:

- how to use the GPIO pins on the Raspberry Pi and not to get them mixed up with the physical pin numbers
- why localhost is not the same as a network IP and how an IP address can keep changing
- why laptop sleep can break SSH sessions
- how long a project can take and how to not give up when you want to chuck everything out the window 😂
- and why physical hardware projects feel extremely satisfying when they finally work 🚦🎉
