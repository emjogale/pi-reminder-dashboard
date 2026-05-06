from gpiozero import LED
import requests
from time import sleep

red = LED(22)
amber = LED(27)
green = LED(23)

lights = [red, amber, green]

def all_off():
	for light in lights:
		light.off()
		
while True:
	red.off()
	amber.off()
	green.off()
	try:
		response = requests.get("http://192.168.0.150:3000/api/status")
		data = response.json()
		
		status = data["status"]
		print("Status:", status)
		
		all_off
		
		if status == "red":
			red.on()
		
		elif status == "amber":
			amber.on()
		
		elif status == "green":
			green.on()
	
	except Exception as e:
		print("Error:", e)
		all_off()
		
	sleep(5)
