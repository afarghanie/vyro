// Isi dengan tautan resmi sebelum publikasi.
const store = ''
const products = [
  ['Blue Notes','Ceria',''],['Pink Ribbon','Ceria',''],['Sky High','Elegan',''],
  ['Class Club','Ceria',''],['The Graduate','Minimalis',''],['Finally','Ceria','']
]
const $ = s=>document.querySelector(s)
const cards=$('#cards'),dialog=$('dialog'),nav=$('nav'),menu=$('#menu')
if(store) $('.shop').href=store
else { $('.shop').innerHTML='Mulai custom <svg aria-hidden="true"><use href="#arrow"/></svg>';$('.shop').href='#custom';nav.children[1].classList.add('mobileCustom') }
function toggleMenu(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function highlight(){
  for(const link of nav.children){
    if(location.hash===link.hash) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('hashchange',highlight)
highlight()
function show(title,desc,custom){
  $('#title').textContent=title
  $('#desc').textContent=desc
  $('#result').hidden=$('#copy').hidden=!custom
  $('#preview').hidden=custom
  $('#status').textContent=''
  dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}
products.forEach(([name,style,url],i)=>{
  const card=document.createElement('button')
  card.className='card'
  card.dataset.style=style
  card.innerHTML='<img width="622" height="414" src="assets/'+i+'.webp" alt=""><span>'+name+'<svg aria-hidden="true"><use href="#arrow"/></svg></span>'
  card.onclick=()=>{
    $('#preview').src=card.querySelector('img').src
    $('#preview').alt='Contoh banner wisuda '+name
    $('#buy').hidden=!(url||store)
    $('#buy').href=url||store
    show(name,'Template banner wisuda digital bergaya '+style.toLowerCase()+'. '+(url||store?'Cek harga dan format file di Lynk.id.':'Ini contoh tampilan. Link pembelian belum tersedia.'),false)
  }
  cards.append(card)
})
const [prev,next]=document.querySelectorAll('.arrows button')
function update(){
  prev.disabled=cards.scrollLeft<=1
  next.disabled=cards.scrollLeft+cards.clientWidth>=cards.scrollWidth-1
}
for (const btn of [prev,next])btn.onclick=()=>{
  const size=cards.querySelector(':not([hidden]).card').offsetWidth+20
  cards.scrollBy({left:btn===prev?-size:size,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
cards.onscroll=update
new ResizeObserver(update).observe(cards)
const filters=document.querySelectorAll('.filters button')
filters.forEach((btn,i)=>btn.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===btn))
  for(const card of cards.children)card.hidden=i!==0&&card.dataset.style!==btn.textContent
  cards.scrollLeft=0
  update()
})
const type=$('#type'),brief=$('#brief'),result=$('#result')
const hints=[brief.placeholder,'Misalnya, lanyard panitia lebar 2 cm, warna biru, dengan logo kampus.','Misalnya, kartu ucapan ukuran A6 dengan foto sahabat dan pesan singkat.','Tulis jenis desain, ukuran, warna, dan teks yang mau dimasukkan.']
type.onchange=()=>{brief.placeholder=hints[type.selectedIndex]}
brief.oninput=()=>brief.setCustomValidity('')
$('form').onsubmit=e=>{
  e.preventDefault()
  if(!brief.value.trim()){brief.setCustomValidity('Tulis dulu ide desain kamu.');brief.reportValidity();return}
  result.value=['Halo VYRO, aku mau tanya soal desain custom.','Jenis desain: '+type.value,'Gaya: '+$('#look').value,'Detail: '+brief.value.trim(),'Bisa info harga dan waktu pengerjaannya?'].join('\n')
  $('#buy').hidden=true
  show('Brief kamu','Cek dulu detailnya. Brief ini belum dikirim. Tutup untuk mengedit atau salin buat dikirim ke tim VYRO.',true)
}
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(result.value);$('#status').textContent='Brief tersalin. Belum dikirim ke VYRO.'}
  catch{result.focus();result.select();$('#status').textContent='Pilih Salin di perangkatmu untuk menyalin brief.'}
}


