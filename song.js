// The episode picker stays in the room and keeps the cats paused during playback.
const tvShows=(()=>{
  const dialog=$('song'),video=dialog.querySelector('video')
  const play=$('songPlay'),volume=$('songSound'),message=$('songMessage')
  volume.append($('sound').querySelector('svg').cloneNode(true))
  function mute(value){
    video.muted=value
    volume.setAttribute('aria-pressed',String(!value))
    volume.ariaLabel=(value?'Включить':'Выключить')+' звук мультика'
  }
  function showState(){
    if(!dialog.open)return
    const again=video.ended||!!video.error
    const action=again?'Ещё раз':video.paused?'Смотреть':'Пауза'
    play.dataset.icon=again?'again':video.paused?'play':'pause'
    play.ariaLabel=action
    play.querySelector('span').textContent=again?action:''
    message.textContent=video.error?'Не удалось открыть мультик':video.ended?'':video.paused?'На паузе':''
  }
  function startMovie(){
    if(video.error)video.load()
    if(video.ended)video.currentTime=0
    message.textContent='Загружаем мультик…'
    video.play().catch(()=>{if(dialog.open&&video.paused)showState()})
  }
  function watch(episode){
    sound.reset()
    video.src=episode.video
    video.ariaLabel=episode.title
    dialog.ariaLabel=episode.title
    mute($('sound').getAttribute('aria-pressed')==='false')
    dialog.showModal()
    startMovie()
  }
  video.onclick=play.onclick=()=>video.paused||video.ended||video.error?startMovie():video.pause()
  volume.onclick=()=>mute(!video.muted)
  $('songClose').onclick=()=>dialog.close()
  dialog.onclose=()=>{
    video.pause()
    video.removeAttribute('src')
    video.load()
    message.textContent=''
  }
  for(const name of ['playing','pause','ended','error'])video.addEventListener(name,showState)
  video.onwaiting=()=>{if(!video.paused)message.textContent='Загружаем мультик…'}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
  window.addEventListener('pagehide',()=>video.pause())

  return panel=>{
    sound.reset()
    panel.classList.add('tvShows')
    panel.querySelector('.wallet').remove()
    const close=panel.querySelector('.closePanel')
    close.ariaLabel='Вернуться в комнату'
    const list=inside(panel,'div','episodeList')
    for(const episode of episodes){
      const card=inside(list,'button','episode')
      card.ariaLabel='Смотреть мультик «'+episode.title+'»'
      const cover=inside(card,'img','')
      cover.alt='';cover.src=episode.cover
      inside(card,'span','duration').textContent=episode.duration
      const title=inside(card,'span','episodeTitle')
      inside(title,'strong','').textContent=episode.title
      inside(title,'span','watchIcon').ariaHidden=true
      card.onclick=()=>watch(episode)
    }
    list.firstChild.focus({preventScroll:true})
    panel.onkeydown=e=>{
      if(e.key==='Escape')close.click()
    }
  }
})()
