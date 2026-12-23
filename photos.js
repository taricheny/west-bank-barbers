const names = ['High fade', 'Classic side part', 'Fade & beard', 'Textured waves', 'Leo Rivera', 'Sam Park']
const viewer = document.querySelector('#photoModal')
names.forEach((name, index) => {
  const button = document.createElement('button')
  const image = new Image()
  image.src = 'style' + index + '.webp'
  image.alt = ''
  button.className = 'tile'
  button.setAttribute('aria-label', 'View ' + names[index])
  button.append(image)
  if (index < 4) button.append(name)
  button.onclick = () => {
    document.querySelector('#photoName').textContent = names[index]
    const photo = document.querySelector('#view')
    photo.src = image.src
    photo.alt = names[index]
    viewer.showModal()
  }
  document.querySelector(index < 4 ? '#grid' : '#portrait'+index).append(button)
})
const toggle = document.querySelector('.toggle')
const links = document.querySelector('#links')
function menu(open) {
  links.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.onclick = () => menu(!links.classList.contains('open'))
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})

// Visitors can try a shop's photos without sending files to a server.
function installGalleryPreview() {
  const panel = document.createElement('details')
  panel.id = 'customize'
  panel.innerHTML = `
    <style>
      #customize{margin:0 0 24px;scroll-margin-top:100px;border-block:1px solid #19191744;padding:15px 0}
      #customize summary{cursor:pointer;font:bold 1rem Arial;color:#962618}
      #customize p{margin:12px 0;font:1rem/1.5 Arial}
      #customize form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));align-items:end;gap:14px}
      #customize label{margin:0;min-width:0}
      #customize label:after{display:none}
      #customize :is(input,select){box-sizing:border-box;appearance:auto;width:100%;margin:5px 0 0;padding:9px;background:white;color:#191917;font:1rem Arial;border:1px solid #888;height:46px}
      #customize .btn{height:46px;padding:10px}
      #customize button[type=reset]{background:none;text-decoration:underline;font:1rem Arial;padding:10px 0;color:inherit}
    </style>
    <summary>Try your own photos</summary>
    <p>Choose a spot and a photo to see your work here. Photos stay in this tab. Refresh to restore the sample gallery.</p>
    <form>
      <label>Gallery spot<select></select></label>
      <label>Photo (up to 8 MB)<input type="file" required accept="image/jpeg,image/png,image/webp"></label>
      <label>Caption<input type="text" maxlength="40" placeholder="e.g. Low taper"></label>
      <button class="btn" type="submit">Preview photo</button>
    </form>
    <button type="reset">Restore all samples</button>
    <span role="status"></span>`
  const grid = document.querySelector('#grid')
  grid.before(panel)
  const originals = names.slice(0, 4)
  const urls = []
  const picker = panel.querySelector('select')
  const [file, caption] = panel.querySelectorAll('input')
  const notice = panel.querySelector('[role=status]')
  const editor = panel.querySelector('form')
  originals.forEach((name,i) => picker.add(new Option((i+1)+' · '+name,i)))
  function setPhoto(i,url,title) {
    const tile = grid.children[i]
    tile.querySelector('img').src = url || 'style'+i+'.webp'
    tile.lastChild.textContent = names[i] = title
    tile.setAttribute('aria-label','View '+title)
    picker.options[i].text = (i+1)+' · '+title
    if (urls[i]) URL.revokeObjectURL(urls[i])
    urls[i] = url
  }
  let revision = 0
  editor.onsubmit = async event => {
    event.preventDefault()
    const current = ++revision
    const data = file.files[0]
    const i = picker.selectedIndex
    if (!data || !['image/jpeg','image/png','image/webp'].includes(data.type) || data.size > 8*1024*1024) {
      notice.textContent = 'Choose a JPEG, PNG or WebP up to 8 MB.'
      return
    }
    const url = URL.createObjectURL(data)
    const probe = new Image()
    probe.src = url
    try { await probe.decode() } catch {
      URL.revokeObjectURL(url)
      if (current === revision) notice.textContent = 'Could not open that image. Try another photo.'
      return
    }
    if (current !== revision) return URL.revokeObjectURL(url)
    setPhoto(i,url,caption.value.trim() || 'Style '+(i+1))
    file.value = caption.value = ''
    notice.textContent = 'Photo '+(i+1)+' updated below.'
    picker.selectedIndex = (i+1)%4
  }
  editor.oninput = () => { revision++; notice.textContent = '' }
  panel.querySelector('[type=reset]').onclick = () => {
    revision++
    originals.forEach((title,i) => setPhoto(i,null,title))
    editor.reset()
    notice.textContent = 'Sample gallery restored.'
  }
  function reveal() {
    if (location.hash === '#customize') {
      panel.open = true
      panel.scrollIntoView()
    }
  }
  window.addEventListener('hashchange',reveal)
  reveal()
}
installGalleryPreview()
