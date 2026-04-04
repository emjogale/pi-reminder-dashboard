const http = require('http');

const html = `
<!doctype html>
 <head>
  <meta charset="UTF-8">
  <title>Emma's Dashboard</title>
  <style>
    body {
	font-family: Arial, sans-serif;
	margin: 40px;
	background: #f4f1fb;
	}
   .card {
	background: white;
	padding: 24px;
	border-radius: 12px;
	box-shadow: 0 2px 8px rgba(0,0,0,0.08);
	max-width: 700px;
	}
    h1 {
	margin-top: 0;
	}
   #time {
	font-size: 1.5rem;
	margin: 16px 0;
	}
   </style>
  </head>
 <body>
   <div class="card">
	<h1>Emma's Amazing Dashboard</h1>
	<p>The Pi is alive and serving this page.</p>
	<div id="time"></div>
	</div>

	<script>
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
	

	</script>   
   </body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-type': 'text/html'})
  res.end(html)
})

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
});
