//Henter alle mine scener
const sceneLanding = document.getElementById('scene-landing');
const sceneDilemma = document.getElementById('scene-dilemma');
const sceneBad = document.getElementById('scene-bad');
const sceneGood = document.getElementById('scene-good');

//Henter alle mine knapper
const btnStart = document.getElementById('btn-start');
const btnSafe = document.getElementById('btn-safe');
const btnUnsafe = document.getElementById('btn-unsafe');
const btnRetry = document.getElementById('btn-retry');
const btnHome = document.getElementById('btn-home');

//Funktion der skjuler alle scener
function hideALLScenes(){
    sceneLanding.classList.add('hidden');
    sceneDilemma.classList.add('hidden');
    sceneBad.classList.add('hidden');
    sceneGood.classList.add('hidden');
}

//Funktion der viser en bestemt scene
function showScene (scene){
    hideALLScenes();
    scene.classList.remove('hidden');
}

//Event listerners

//knap på landingpage --> går til dilemma
btnStart.addEventListener('click', function(){
    showScene(sceneDilemma);
});

//knap - sikkert valg --> går til god beslutning
btnSafe.addEventListener('click', function(){
    handleChoice('safe');
});

//knap - usikkert valg --> går til dårlig slutning
btnUnsafe.addEventListener('click', function(){
    handleChoice('unsafe');
});

//knap - prøv igen --> går tilbage til dilemma
btnRetry.addEventListener('click', function(){
    showScene(sceneDilemma);
});

//knap - gå til forsiden --> går tilbage til landingpage
btnHome.addEventListener('click', function(){
    showScene(sceneLanding);
});


//Funtion der styre det forgrenede scenarie
function handleChoice(choice){
    if (choice === 'safe'){
        showScene(sceneGood);
    } else{
        showScene(sceneBad);
    }
}

