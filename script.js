const pianoKeys = document.querySelectorAll('.piano-keys .key'),
volumeSlider = document.querySelector('.volume-slider input'),
keysCheckbox = document.querySelector('.keys-checkbox input');
let allKeys= [],
 audio = new Audio('tunes/a.wav'); //creating audio object, by default audio src is "a" tune
const playTune = (key) => {
    audio.src = `tunes/${key}.wav`; //passing audio src based on key pressed
     audio.play(); //playing audio
     const clickedKey = document.querySelector(`[data-key="${key}"]`); //clicking data-key value
        clickedKey.classList.add('active'); //adding active class to the clicked key
        setTimeout(() => { //removing active class after 150ms
            clickedKey.classList.remove('active');
        },150);
    }

pianoKeys.forEach(key => {
    allKeys.push(key.dataset.key); //pushing data-key value to allKeys array
    key.addEventListener('click', () => playTune(key.dataset.key)) //passing data-key value
   console.log(key.dataset.key);
 })

const pressedKey = (event) => {
   // console.log(event);
   //if the pressed key is present in the allKeys array, only then call the playTune function
   if(allKeys.includes(event.key))
    playTune(event.key);
}

const handleVolume = (event) => {
    audio.volume = event.target.value; //passing the volume slider value as audio volume
}

const handleKeys = () => {
    //toggling "hide" class based on checkbox status
    pianoKeys.forEach(key => key.classList.toggle('hide'));
}

keysCheckbox.addEventListener('click',handleKeys);
volumeSlider.addEventListener('input',handleVolume);
document.addEventListener('keydown',pressedKey);