let pendingSuggestion = null;
const ALL_QUESTIONS = [

{
question:"name an ability orb type",
answers:{
"Mini-Deathsurge" :30,
"Resist Waves" :10,
"Cash Back" :60,
"Resist Knockback" :10,
"Boost Stories of Legend" :85,
"Colossus Slayer" :85,
"Cat Cannon Charge" :100,
"Resist Toxic" :60,
"Dodge Attack" :30,
"Resist Slow" :30,
"Resist Curse" :30,
"Boost Uncanny Legends" :85,
"Single Surge Counter" :100,
"Berserker" :85,
"Shortened Cooldown" :60,
"Resist Freeze" :10,
"Resist Weaken" :10,
"Cost Down" :30,
"Resist Surges" :30,
"First Bounty Up" :60,
"Resists Explosions" :10,

}
},
{
question:"name a uber u can get |first form only| from the River City Clash Capsules Dark Team",
answers:{
"Maeda Keiji" :30,
"Vars" :10,
"Kuu" :10,
"Balaluga" :30,
"Akira" :85,
"Splendid Ganesha" :85,
"Issun Boshi" :100,
"Tekachi" :60,
"Dynasaurus Cat" :30,
"Ryuichi" :10,

}
},


{
question:"name a cat added involved in a new catcombo in update 9.0",
answers:{
"Relentless Gladios" :85,
"Li'l Tank Cat" :60,
"Myrcia" :60,
"Reindeer Fish Cat" :100,
"Koi Cat" :30,
"Lasvoss" :10,
"Li'l Nyandam" :10,
"Killer Cat" :10,
"Narita Kaihime" :60,
"Red Riding Mina" :30,
"Moneko" :30,

}
},

{
question:"name an enemy that is buffed to above 999% in the eighteenth stage in Pt. 1: A Decade of Memories.",
answers:{
"Ginger Snache" :85,
"Sir Seal" :60,
"One Horn" :60,
"Evil Emperor Nyandam" :100,

}
},
{
question:"what is something cat shrine will give you if you donate 3 million xp",
answers:{
"Special Catseye":30,
"Rare Catseye":10,
"super Rare Catseye":60,
"Uber Rare Catseye":85,
"Legend Catseye":100,
}},
{
question:"name an enemy in cubist crimes",
answers:{
"Squire Rel":30,
"Doge":10,
"Snache":85,
"Those Guys":60,
"B.B.Bunny":100,
"Brollow":10,
}},

{
question:"name a stage in 'Teacher! It's Spring'",
answers:{
"Cat School Musical":60,
"I can feel it":10,
"The Catbook":85,
"P.S Cat Loves You":100,
"100 Cat Dates":60,
"Lament":30,
"I L U":10,
"Let's Start Over":30,

}},


{
question:"Name a cat with massive damage to blacks",
answers:{
"Sanada Yukimura":10,
"kasa jizo":10,
"Child of Destiny Phono":10,
"D'artanyan":10,
"Weightlifter Cat":10,
"Mekako Saionji":30,
"Twinstars":30,
"Adventurer Kanna":30,
"Hattori Hanzo":30,
"Sweet Aphrodite":30,
"Amakusa Shiro":30,
"Gunduros":30,
"Occultist Cat":30,
"Sakura":30,
"Wyvern":60,
"Shadow":60,
"Kaioh Cat":60,
"Catnip Dragon":60,
"Choco Capsule":85,
"Ultraman Cat":85,
"Megurine Luka":85,
"Holy Knight Alibaba":100,
"Kaworu Cat":60,
"The 4th Angel":60,
"Kaworu & Cat":30,
"Gudegude Pudding":85,
"Shining Amaterasu":30,
"Crazed Yuki":60,
"Spooky Thundia":60,
"Cow Princess":60,
"Plug Suit Kaworu":60,
"Moon Kaworu":60,
"Moon Kaworu Cat":60,
"Spooky Thundia, type β":60,
"Jizo's Moving Castle":10,
"Jizo's Mega-Castle":10,
"Ultra Kasa Jizo":10,
"Ring Girl Cat":10,
"Pizza Cat":10,
"Crazed Yuki & Cat":60,
"Crazed Catgirl Yuki":60,
"Glorious Amaterasu":30,
"Almighty Amaterasu":30,
"Twinstars, type Φ":10,
"Divine Twinstars":10,
"Meow-sketeer":10,
"Dark Catman":30,
"Ultimate Catman":30,
"Wyvern":60,
"Wyvern Cat":60,
"Wyvern Cat & Alec":60,
"Gudegude à la mode":85,
"Miya Ōdō Rabbit":100,
"4th Angel Cat":30,
"Holy King Alibaba":100,
"Ghost Alibaba":100

}
},

{
question:"name a immune to slow enemy",
answers:{
"10th Anniversary Scarecrow" :100,
"11th Anniversary Scarecrow" :100,
"644" :100,
"709" :100,
"710" :100,
"720" :100,
"734" :100,
"774" :100,
"Ancient Magamojoe" :30,
"Awakened Eva Unit-13" :30,
"Baki Hanma" :30,
"Cafeteria Cat" :10,
"Casaurian Ahirujo" :60,
"Clown Base" :30,
"Crocodylidae Kurocroc" :30,
"Cumulus Gallus" :30,
"Daboo of the Dead" :10,
"Dark Wind" :60,
"Doremi" :30,
"Elder Flame Doron" :10,
"Elephantidae Papaou" :10,
"Emperor Warumongar" :60,
"Ensanglion the Calamity" :30,
"Eva Unit-13" :60,  
"Filibuster Obstructa" :30,
"Finale Base":30,
"Freeze Scarecrow" :30,
"Grand Emperor Warumongar" :60,
"Heavenly Herald Papuu" :10,
"Homulilly" :30,
"Infernal Pegasus Deonil" :60,
"Jellyfish Base" :30,
"Jellyfish Base 2" :30,
"Kaoru Hanayama" :10,
"Killer Axe Cat Base" :10,
"M. Bison" :30,
"Malevolent Mohawk Cat" :10,
"Metafilibuster" :10,
"Origin Base" :30,
"Osamu Mikumo & Doge" :60,
"Parasol Base"   :60,
"Red Wind" :30,
"Relay Base" :30,
"Sakura Miku" :60,
"Shadow" :30,
"Shin Godzilla" :60,
"Sonic" :30,
"Suidae Piggicus" :30,
"Sunrise Doge" :10,
"Surge Base " :10,
"Tsubo" :100,
"Wafer Cat XL" :10,
"Walpurgisnacht" :30,
"White Wind" :80,
"Zangief" :60,
"Zeruel":85,
}
},

{
question:"Name a Battle Cats Trait",
answers:{
"relic":60,
"aku":30,
"alien":30,
"red":10,
"starred alien":85,
"unstarred alien":60,
"black":10,
"traitless":10,
"zombie":30,
"angel":30,
"metal":30,
"floating":60,
"behemoth":60,
"colossus":85,
"sage":85,
"witch":100,
"eva":85,
}
},

{
question:"Name a Legend Rare",
answers:{
"Hiko Seijuro" :100,
"Hiko Seijuro CC" :100,

"Moonlit Boy Kaworu" :85,
"Emissary of the Setting Moon Kaworu" :85,

"Izanami of Dusk" :60,
"Izanami of Eventide" :85,

"Daybreaker Izanagi" :10,
"Dawnbringer Izanagi" :10,

"Emperor Cat" :30,
"Tyrant Cat" :30,

"Kyosaka Nanaho" :30,
"True Kyosaka Nanaho" :30,

"Akuma" :10,
"Akuma CC" :10,

"Gaia the Creator" :30,
"Gaia the Supreme" :30,

"Doktor Heaven" :10,
"Professor Abyss" :10,

"Lumina" :10,
"Luminalia" :10,

"Black Zeus" :60,
"Dark Lord Zeus" :60,

"Mighty Kristul Muu" :10,
"Doom Engine Pandora" :10,

"Legeluga" :30,
"Legelan Pasalan" :30,

"Wonder MOMOCO" :30,
"Cutie MOMOCO" :30,
"Starlight MOMOCO" :30,

"High Lord Babel" :10,
"Babel the Darkflame" :10,
"God-Emperor Babel" :10,

"Jeanne" :30,
"Jeanne, type ψ" :30,
"Divine Jeanne ψ" :30,

"Musashi Miyamoto" :30,
"Wargod Miyamoto" :30,
"Immortal Miyamoto" :30,


"Ushiwakamaru" :30,
"Colossal Benkei" :30,
}
},

{
question:"Name an Advent Boss",
answers:{
"Cruel Angel Clionel":10,
"Hannya":10,
"Queen B":10,
"Daboo of the Dead":10,
"King Wahwah":10,
"Bakoo":60,
"Puffsley's Comet":60,
"Kappy Jr.":30,
"Evil Emperor Cat":60,
"Possessed Empress":85,
"Sathankhamun VIII":100,
"Masked Okame":60,
"Heavenly Herald Papuu":60,
"Queen Mother V":85,
"Everlord Wanwan":60,
"Death Angel Z-Onel":85,
"Doremi":30,
"Infernal Tyrant Nyandam":85,
"Kappy Kawano":60,
"Xenobeast Bunaglios":85,
"Jumbo Jones":100,
"Poultrio":10,
}
},

{
question:"Name a Catfruit",
answers:{
"gold catfruit":60,
"epic catfruit":60,
"purple catfruit":30,
"red catfruit":10,
"blue catfruit":30,
"green catfruit":10,
"yellow catfruit":30,
"Elder Catfruit":85,
"Aku Catfruit":100,
}
},

{
question:" name a'strengthen' effects up cat combo",
answers:{
"Macho Man":10,
"Troubled Youth":30,
"Pointy Bits":100,
"Cosplay Fans":85,
"Wartime Burial":60,


}
},

{
question:"Name a gacha banner",
answers:{
"THE DYNAMITES":10,
"Tales of the Nekoluga":10,
"Sengoku Wargods Vajiras":10,
"Cyber Academy Galaxy Gals":30,
"Lords of Destruction DRAGON EMPERORS":10,
"Ancient Heroes ULTRA SOULS":30,
"Justice Strikes Back! Dark Heroes":30,
"The Almighties: The Majestic Zeus":10,
"Frontline Assault IRON LEGION":10,
"Girls & Monsters: Angels of Terror":30,
"Nature's Guardians ELEMENTAL PIXIES":10,
"Valentine Gals":30,
"White Day Capsule":60,
"Easter Carnival":60,
"June Bride Capsule":30,
"Gals of Summer Sunshine":60,
"Gals of Summer Blue Ocean":85,
"Halloween Capsules":30,
"Xmas Gals":30,
"RED BUSTERS":30,
"AIR BUSTERS":30,
"METAL BUSTERS":30,
"WAVE BUSTERS":30,
"Colossus Busters":60,
"UBERFEST":10,
"SUPERFEST":10,
"RoyalFest":10,
"Dynasty Fest":30,
"Best of the Best":30,
"NEO Best of the Best":60,
"Best of the Best Milestone Edition":30,
"Million Arthur":100,
"Dragon Poker":85,
"Princess Punt Sweets":60,
"Merc Storia":30,
"Survive! Mola Mola!":60,
"Shoumetsu Toshi":85,
"Metal Slug":85,
"Yurudrasil":100,
"Puella Magi Madoka Magica":85,
"Crash Fever":60,
"Gudetama":60,
"Fate/Stay Night: Heaven's Feel":60,
"Power Pro Baseball":60,
"Neon Genesis Evangelion":30,
"Neon Genesis Evangelion 2nd Strike":30,
"Bikkuriman":30,
"Street Fighter Blue Team":30,
"Street Fighter Red Team":30,
"Hatsune Miku":10,
"Ranma 1/2":85,
"River City Ransom":60,
"Tower of Saviors":100,
"Rurouni Kenshin":30,
"Baki Hanma":30,
"Sonic the Hedgehog":60,
"Demon Slayer: Kimetsu no Yaiba":60,
"epicfest":30,

}
},
{
question:"name a collaboration event |just the name will do|",
answers:{
"Million Arthur":100,
"Dragon Poker":85,
"Princess Punt Sweets":60,
"Merc Storia":30,
"Survive! Mola Mola!":60,
"Shoumetsu Toshi":85,
"Metal Slug":85,
"Yurudrasil":100,
"Puella Magi Madoka Magica":85,
"Crash Fever":60,
"Gudetama":60,
"Fate/Stay Night: Heaven's Feel":60,
"Power Pro Baseball":60,
"Neon Genesis Evangelion":30,
"Neon Genesis Evangelion 2nd Strike":30,
"Bikkuriman":30,
"Street Fighter Blue Team":30,
"Street Fighter Red Team":30,
"Hatsune Miku":10,
"Ranma 1/2":85,
"River City Ransom":60,
"Tower of Saviors":100,
"Rurouni Kenshin":30,
"Baki Hanma":30,
"Sonic the Hedgehog":60,
"Demon Slayer: Kimetsu no Yaiba":60,

}
},
    
{
question:"name a relic enemy",
answers:{
"Relic Bun-Bun":10,
"Relic Doge":10,
"Sir Rel":30,
"Oldhorn":10,
"Othom":30,
"Loris":60,
"Lowkey":85,
"M. Ost":85,
"Mr. Puffington":30,
"Golem Sunfish":60,
"Haniwanwan":30,
"Ancient Magamojoe":85,
"Zero Luza":10,
"Iguanidae Ibilujon":100,
"Shachiko":85,
"Primeval Cyclone":30,
"Queen Mother V":10,
"Evil Emperor Cat":10,
"Gigahaniwan":60,
"Dogumaru":30,
"Urs & Fenrir":10,
"Elder Flame Doron":30,
"Idi:Re":10,
"Masked Grandmaster Cat":30,
"Ultima Beast Naala":60,
"Spiritual Yulala":60,
"Great Ape Luza":30,
"Esoteric Uril":60,
"Sage of Life Dr. Nova":30,
"Idi:Ne":30,

}
},

{
question:"name a gamatoto helper of rank 'lackey'",
answers:{

"Tig":60,
"Petey":10,
"Bill":10,
"Baxter":85,
"Jann":60,
"Ian":10,
"Sally":10,
"Alvin":10,
"Ursula":85,
"Lee":10,
"Henry":10,
"Jonny":10,
"Axel":60,
"Sid":30,
"Peggy":60,
"Ilsa":30,
"Ellen":30,
"Butch":60,
"Max":10,
"Orville":100,
"Howie":60,
"Clara":10,
"Maria":30,
"Kumiko":60,
"Chichi":85,
"Jay":10,
"Bjorn":10,
"Iris":30,
"Hiram":100,
"Zip":60,
}
},
{
question:"name a long distance super rare",
answers:{
"Aoi Hayakawa":100,
"Aoi Hayakawa CC":100,
"Baseball Mask α":100,
"Lifeguard Cats":85,
"Sweet Bro Cats":85,
"Gelato Bro Cats":85,
"Little Leaguer Cat":30,
"Major Leaguer Cat":30,
"Golfer Cat":30,
"Nerd Cat":10,
"Hacker Cat":10,
"Cyberpunk Cat":10,
"Nymph Cat":60,
"Medalist Cat":60,
"Fiend Cat":60,
"Otaku Geek Cat":100,
"Hacker Geek Cat":100,
"Vaulter Cat":10,
"Polevaulter Cat":10,
"Housewife Cat":10,
}
},
{
question:"name a cat/enemy/stage that was added in version 9.4",
answers:{
"Hades the Punisher":60,
"Hades the Deathdealer":60,
"Hatsune Miku":10,
"Hatsune Miku CC":10,
"Sakura Miku":30,
"Sakura Miku CC":30,
"Kagamine Rin & Len":30,
"Miku Cat":60,
"Kagamine Rin & Len CC":30,
"Miku Cat CC":60,
"Rugby Cat":30,
"Quarterback Cat":30,
"Citizen Mola":30,
"Master of the Pacific":30,
"Jester Queen Deale":85,
"MikuDoge":10,
"MikuGory":10,
"MikuBear":10,
"Everlord Wanwan":60,
"Unearthed Artifacts":100,
"Dogsville":85,
"Trench Warfare":85,
"The Precipice":60,
"An Hour's Training":85,
"Beastly Roost":60,
"A Month's Training":85,
"Lake of Lava":60,
"A Year's Training":60,
"10 Meters Deep":100,
"Monster's Nest":60,
"Manbosaki Strikes!":60,
"MIKU CHERRY":30,
"MIKU EXPO":30,
}
},

{
question:"name a critter with wave/miniwave/surge/minisurge/explosion",
answers:{
"Superstar Moneko":30,
"Valentine's Neneko":60,
"Sweetheart Neneko":60,
"True Love Neneko":60,
"Agent Staal":30,
"Edgemaster Staal":30,
"E. Kubilan Pasalan":10,
"Shakurel Lion":100,
"Shakurel Lion CC":100,
"Neo Backhoe Cat":60,
"Heavenly Cat Heroes":85,
"Koneko":10,
"Superstar Koneko":10,

}
},

{
question:"name a conjuror that is immune to warp",
answers:{
"Steel Sergeant Axel":85,
"Mamolan Pasalan":30,
"Moririn":100,
"Master of Selection Darvin":30,
"Master of Selection Clawvin":30,
"Lone Moon Lunos":10,
"Lunos the Eclipsed":10,

}
},
    
];
// =====================================
// ONE-ATTEMPT QUESTIONS
// =====================================
// Players only get ONE guess.
// Wrong answers immediately count as MISS.
// Correct answers award their usual points.

const ONE_ATTEMPT_QUESTIONS = [

    {
        
question:"name a trait that does not appear in Frontier Shrine |1 attempt only|",
answers:{
"relic":10,
"aku":10,
"alien":60,
"starred alien":30,
"unstarred alien":60,
"traitless":85,
"zombie":60,
"angel":30,
"metal":10,
"floating":100,
"behemoth":10,
"colossus":10,
"sage":10,
"witch":10,
"eva":10,
}},
        

 {
question:"name a trait that appears in the final stage of Sauna of Paradise |1 attempt only|",
answers:{
"red":30,
"traitless":85,
"zombie":60,
"floating":100,
}},

];
let questions = shuffle([

    ...ALL_QUESTIONS.map(q => ({
        ...q,
        oneAttempt: false
    })),

    ...ONE_ATTEMPT_QUESTIONS.map(q => ({
        ...q,
        oneAttempt: true
    }))

]).slice(0,7);

let currentQuestion = 0;

let totalScore = 0;

let totalDepth = 0;

let shaftOffset = 0;

let timer;

let timeLeft = 30;

loadQuestion();

function shuffle(arr){

for(let i=arr.length-1;i>0;i--){

let j =
Math.floor(Math.random()*(i+1));

[arr[i],arr[j]] =
[arr[j],arr[i]];
}

return arr;
}

function startTimer(){

clearInterval(timer);

timeLeft = 30;

updateTimer();

timer = setInterval(()=>{

timeLeft--;

updateTimer();

if(timeLeft<=0){

clearInterval(timer);

submitForcedMiss();

}

},1000);
}

function updateTimer(){

document.getElementById("timer")
.innerText =
"Time Left: " + timeLeft;
}

function loadQuestion(){

startTimer();

document.getElementById("progress")
.innerText =
"Question " +
(currentQuestion+1) +
" / 7";

document.getElementById("question")
.innerText =
questions[currentQuestion].question;

document.getElementById("answerBox")
.value = "";
}

function rarity(points){

if(points===10) return "NORMAL";

if(points===30) return "SUPER";

if(points===60) return "RARE";

if(points===85) return "SUPER RARE";

if(points===100) return "UBER RARE";

return "MISS";
}

function descentAmount(points){

if(points===10) return 250;

if(points===30) return 600;

if(points===60) return 1000;

if(points===85) return 1600;

if(points===100) return 2200;

return 0;
}

function submitForcedMiss(){

    clearInterval(timer);

    pendingSuggestion = null;

    document
    .getElementById("suggestionScreen")
    .style.display = "none";

    showResult("No Answer",0);
}

function levenshtein(a, b) {

    const matrix = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }

    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {

        for (let j = 1; j <= a.length; j++) {

            if (
                b.charAt(i - 1) ===
                a.charAt(j - 1)
            ) {

                matrix[i][j] =
                matrix[i - 1][j - 1];

            } else {

                matrix[i][j] =
                Math.min(

                    matrix[i - 1][j - 1] + 1,

                    matrix[i][j - 1] + 1,

                    matrix[i - 1][j] + 1

                );
            }
        }
    }

    return matrix[b.length][a.length];
}
function similarity(a,b){

    let distance =
    levenshtein(a,b);

    let longest =
    Math.max(
        a.length,
        b.length
    );

    return 1 -
    (distance / longest);
}
function submitAnswer(){

   function submitAnswer(){

    let answer =
    document.getElementById("answerBox")
    .value.toLowerCase().trim();

    if(answer === "") return;

    let question = questions[currentQuestion];

    let allAnswers = Object.keys(question.answers);

    let matchedAnswer = allAnswers.find(
        key => key.toLowerCase().trim() === answer
    );

    // Correct answer
    if(matchedAnswer !== undefined){

        processAnswer(matchedAnswer);
        return;
    }

    // Find closest answer
    let closest = null;
    let bestScore = 0;

    for(let item of allAnswers){

        let score = similarity(
            answer,
            item.toLowerCase().trim()
        );

        if(score > bestScore){
            bestScore = score;
            closest = item;
        }
    }

    // Autocorrect suggestion
    if(bestScore >= 0.80){

        pendingSuggestion = closest;

        document.getElementById("questionScreen")
        .style.display = "none";

        document.getElementById("suggestionScreen")
        .style.display = "block";

        document.getElementById("suggestedAnswer")
        .innerText = closest;

        return;
    }

    // Wrong answer on one-attempt question
    if(question.oneAttempt){

        clearInterval(timer);
        showResult("Wrong Answer",0);
        return;
    }

    // Normal question: try again
    document.getElementById("answerBox")
    .value = "";
}function acceptSuggestion(){

    document
    .getElementById(
    "suggestionScreen")
    .style.display =
    "none";

    processAnswer(
    pendingSuggestion
    );
}

function rejectSuggestion(){

   function rejectSuggestion(){

    document.getElementById("suggestionScreen")
    .style.display = "none";

    pendingSuggestion = null;

    // One-attempt question: rejection means MISS
    if(questions[currentQuestion].oneAttempt){

        clearInterval(timer);

        showResult("Wrong Answer",0);

        return;
    }

    // Normal question: allow another guess
    document.getElementById("questionScreen")
    .style.display = "block";

    document.getElementById("answerBox")
    .value = "";
}

function showResult(answer,points){

document.getElementById("questionScreen")
.style.display="none";

document.getElementById("resultScreen")
.style.display="block";

document.getElementById("shownAnswer")
.innerText=answer;

document.getElementById("shownRarity")
.innerText=rarity(points);

document.getElementById("shownPoints")
.innerText=
points + " Points";

setTimeout(()=>{

document.getElementById("resultScreen")
.style.display="none";

showDescent(points);

},1200);
}

function showDescent(points){

document.getElementById("descentScreen")
.style.display="block";

let movement =
descentAmount(points);

totalScore += points;

totalDepth += movement;

shaftOffset += movement;

let shaft =
document.getElementById("shaft");

shaft.style.transition =
"top 3s ease";

shaft.style.transition = "none";
shaft.style.top = (-shaftOffset + movement) + "px";

shaft.offsetHeight;

shaft.style.transition = "top 3s ease";
shaft.style.top = (-shaftOffset) + "px";
setTimeout(()=>{

document.getElementById("descentScreen")
.style.display="none";

nextQuestion();

},3500);
}

function nextQuestion(){

currentQuestion++;

if(currentQuestion>=7){

endGame();

return;
}

document.getElementById("questionScreen")
.style.display="block";

loadQuestion();
}

function endGame(){

document.getElementById("endScreen")
.style.display="block";

document.getElementById("finalScore")
.innerText =
"Score: " + totalScore;

document.getElementById("finalDepth")
.innerText =
"Depth: " +
totalDepth +
"m";
}
function processAnswer(answer){

    clearInterval(timer);

    let points =
    questions[currentQuestion]
    .answers[answer];

    showResult(
    answer,
    points
    );
}
