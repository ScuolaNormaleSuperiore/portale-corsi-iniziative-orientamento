@extends('app')

@section('content')

<body>
<div id="app">
	<ul class="loader">
		<li class="dot">O</li>
		<li class="dot">R</li>
		<li class="dot">I</li>
		<li class="dot">E</li>
		<li class="dot">N</li>
		<li class="dot">T</li>
		<li class="dot">A</li>
		<li class="dot">M</li>
		<li class="dot">E</li>
		<li class="dot">N</li>
		<li class="dot">T</li>
		<li class="dot">O</li>
		<li class="dot">&nbsp;</li>
		<li class="dot">S</li>
		<li class="dot">N</li>
		<li class="dot">S</li>
	</ul>
</div>
 
<style>
	.loader{
  display:flex;
  gap:10px;
  align-items:center;
  justify-content:center;
  padding:0;
  margin:0;
  list-style:none;
  height:100vh; /* opzionale: altezza del contenitore */
}
.loader li{
	width:50px;
  height:50px;
  border-radius:50%;
  background:var(--loader-color,#005A74);
  opacity:0.3;
  transform:scale(0.6);
  animation:loader-pulse 1s infinite ease-in-out;

  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0;          /* rimuovi padding */
  line-height: 1;      /* opzionale per sicurezza */
  color: #fff;         /* esempio colore testo */
  font-size: 20px;
}

/* ritardo progressivo per effetto "onda" */
.loader li:nth-child(1){ animation-delay: 0s; }
.loader li:nth-child(2){ animation-delay: 0.08s; }
.loader li:nth-child(3){ animation-delay: 0.16s; }
.loader li:nth-child(4){ animation-delay: 0.24s; }
.loader li:nth-child(5){ animation-delay: 0.32s; }
.loader li:nth-child(6){ animation-delay: 0.40s; }
.loader li:nth-child(7){ animation-delay: 0.48s; }
.loader li:nth-child(8){ animation-delay: 0.56s; }
.loader li:nth-child(9){ animation-delay: 0.64s; }
.loader li:nth-child(10){ animation-delay: 0.72s; }
.loader li:nth-child(11){ animation-delay: 0.80s; }
.loader li:nth-child(12){ animation-delay: 0.88s; }
.loader li:nth-child(13){ animation-delay: 0.96s; }
.loader li:nth-child(14){ animation-delay: 1.04s; }
.loader li:nth-child(15){ animation-delay: 1.12s; }
.loader li:nth-child(16){ animation-delay: 1.20s; }

@keyframes loader-pulse{
  0%,100%{ transform:scale(0.6); opacity:0.3; }
  50%{ transform:scale(1);   opacity:1;   }
}

/* varianti: dimensione/colore facilmente modificabili */
.loader.small li{ width:8px;height:8px; gap:6px; }
.loader.large li{ width:16px;height:16px; gap:14px; }
.loader li{ background:var(--loader-color,#005A74); }

</style>
</body>
@endsection

