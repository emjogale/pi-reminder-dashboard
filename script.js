/*  document.getElementById('time').textContent = 'HELLO FROM JS LAND';
	console.log('script is running'); */

	 function updateTime() {
	 console.log("running  updateTime")
	  const now = new Date();
	console.log("now is : ", now);
	  document.getElementById('time').textContent = "Current time: " + now.toLocaleString();
	}
	  updateTime();
	  setInterval(updateTime, 1000);