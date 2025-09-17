
const CONTRACT = "SoLaNaCa1234FAKEGFEXAMPLEADDRESSdontuse";
function copyCA(){navigator.clipboard.writeText(CONTRACT).then(()=>{alert("Contract copied!");});}
function toggleMenu(){const n=document.getElementById('navLinks');n.style.display=(n.style.display==='flex')?'none':'flex';}
