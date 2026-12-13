const navButtons = [...document.querySelectorAll('.nav-item')];
const pages = [...document.querySelectorAll('.page')];
const crumb = document.getElementById('currentCrumb');
const sidebar = document.getElementById('sidebar');
const toast = document.getElementById('toast');
const descriptions = {
  'text-video':['Text to Video','Describe a video idea and plan its visual direction.'],
  'image-video':['Image to Video','Add a reference image and describe the motion you want.'],
  'image':['Image Generator','Describe the image you want to create.'],
  'avatar':['Talking Avatar & Lip Sync','Plan an avatar, dialogue and lip-sync scene.'],
  'characters':['Character Studio','Create character concepts and keep their details consistent.'],
  'scenes':['Scene Builder','Organize shots, camera movement and transitions.'],
  'ads':['Ad Creator','Plan product, food, fashion and business advertisements.']
};
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
function openPage(key){
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.page===key));
  pages.forEach(p=>p.classList.remove('active'));
  if(key==='overview'){document.getElementById('page-overview').classList.add('active');crumb.textContent='Overview';}
  else if(key==='projects'){document.getElementById('page-projects').classList.add('active');crumb.textContent='My Projects';}
  else {
    document.getElementById('page-workspace').classList.add('active');
    const [title,desc]=descriptions[key]||descriptions['text-video'];
    document.getElementById('workspaceTitle').textContent=title;
    document.getElementById('workspaceDescription').textContent=desc;
    crumb.textContent=title;
  }
  sidebar.classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
navButtons.forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.go)));
document.getElementById('menuButton').addEventListener('click',()=>sidebar.classList.toggle('open'));
document.getElementById('generateButton').addEventListener('click',()=>{
  const prompt=document.getElementById('promptInput').value.trim();
  if(!prompt){showToast('Please describe your idea first.');return;}
  showToast('Saved as a local draft preview. AI generation is not connected yet.');
});
document.getElementById('fileInput').addEventListener('change',e=>{
  const file=e.target.files[0];
  if(file) showToast('Reference selected: '+file.name);
});
