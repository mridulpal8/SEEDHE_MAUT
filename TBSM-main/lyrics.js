// lyrics.js - Synchronized lyrics database for Seedhe Maut (TBSM) tracks
// Supports timestamped lyrics (time in seconds) for real-time karaoke sync
// Clicking any lyric line allows instant seek in playback!

const lyricsDatabase = {
    "Nanchaku": [
        { time: 0.0, text: "Seedhe Maut, MC Stan..." },
        { time: 4.5, text: "Khuja Mat, haan!" },
        { time: 8.0, text: "Nanchaku chale haath me, do do dhar hai baat me" },
        { time: 12.0, text: "Raat me nikle shikaar pe, launde bethe ghaat me" },
        { time: 15.5, text: "Dilli se P-Town seedha connection" },
        { time: 19.0, text: "Bhasad me faad de direct action" },
        { time: 23.0, text: "Encore, Calm, Stan sab on deck" },
        { time: 27.0, text: "Sun beta dhyaan se, lagao na check" },
        { time: 31.0, text: "Aankhon me aag hai, dil me na khauf" },
        { time: 35.0, text: "Dilli ke launde hain, game kare drop" },
        { time: 39.0, text: "Nanchaku ghume toh bache na koi" },
        { time: 43.0, text: "TBSM for life, hum saare royi!" },
        { time: 48.0, text: "Seedhe Maut tera bhai, baatcheet high" },
        { time: 54.0, text: "Saath me Stan, bajela gaana pura fly!" },
        { time: 60.0, text: "Ye DHH ka anthem, yaad rakhna bhai!" }
    ],
    "Hola Amigo": [
        { time: 0.0, text: "Hola Amigo, kaise ho theek ho?" },
        { time: 4.0, text: "KRSNA, Calm, Encore - DHH kings" },
        { time: 8.5, text: "Pehle seekho fir aake bolo" },
        { time: 12.5, text: "Baatcheet aisi ki dushman bhi kholo" },
        { time: 16.0, text: "Aaye hum scene me toh hila pura game" },
        { time: 20.0, text: "Skill ki baat karo, na maango fame" },
        { time: 24.5, text: "Seedhe Maut KRSNA, no competition" },
        { time: 28.5, text: "Top pe baithe hain, that's the ambition!" },
        { time: 33.0, text: "Hola Amigo, kaise ho theek ho?" },
        { time: 37.0, text: "Bina wajah ungli na humse seekho!" },
        { time: 42.0, text: "Flow itna ganda ki sar chakra jaye" },
        { time: 46.5, text: "Dilli se awaaz har sheher me chaaye!" }
    ],
    "101": [
        { time: 0.0, text: "Ek sau ek (101)..." },
        { time: 3.5, text: "Karu main jo mera mann kare!" },
        { time: 7.0, text: "Seedhe Maut tera bhai, koi na darr kare" },
        { time: 11.0, text: "Ek sau ek, 101, bas 101!" },
        { time: 15.0, text: "Aake dekh launde kya kar rahe" },
        { time: 18.5, text: "Bheed me bhi alag hi chal rahe" },
        { time: 22.0, text: "Kaam pe dhyaan, na faltu ki baatein" },
        { time: 26.0, text: "Mehnat se kaati hain kaali ye raatein" },
        { time: 30.5, text: "Dilli ki sadkon se stage pe utre" },
        { time: 34.5, text: "Jitne bhi aaye the aage sab bikhre" },
        { time: 39.0, text: "TBSM 4 Life, yahi apna naara" },
        { time: 43.5, text: "Jeet ke dikhaya humne scene ye saara!" }
    ],
    "Namastute": [
        { time: 0.0, text: "Namastute..." },
        { time: 3.0, text: "Sez on the beat boy!" },
        { time: 6.5, text: "Aao kabhi haveli pe, baatcheet tight" },
        { time: 10.0, text: "Hath jod ke namaste, scene me delight" },
        { time: 14.0, text: "Seedhe Maut tera bhai, encore aur calm" },
        { time: 18.0, text: "Har ek verse me le aate toofan" },
        { time: 22.0, text: "Bole jo bhi peeth peeche sabko pranaam" },
        { time: 26.5, text: "Stage pe aate hi machate kohraam" },
        { time: 31.0, text: "Namastute! Namastute!" },
        { time: 35.0, text: "Dilli se seedha dilon pe raj kare!" }
    ],
    "Maina": [
        { time: 0.0, text: "Udi maina daal pe..." },
        { time: 5.0, text: "Sochti thi kya hoga aage chal ke" },
        { time: 10.0, text: "Khwaab the bade par pankh the halke" },
        { time: 15.0, text: "Dheere dheere aasmaan me udne lagi" },
        { time: 20.0, text: "Nayaab ye safar, ye kahani nayi" },
        { time: 25.5, text: "Raste me mile kai saare toofan" },
        { time: 30.0, text: "Par hausla tha aisa ki bana liya naam" },
        { time: 35.0, text: "Maina tu ud ja, rok sake na koi" },
        { time: 40.0, text: "Tere saath hai TBSM, saath hai har koi!" }
    ],
    "Khatta flow": [
        { time: 0.0, text: "Khatta Flow! Seedhe Maut ft. KR$NA" },
        { time: 4.5, text: "Bars itne teekhe jaise khatta nimbu" },
        { time: 8.5, text: "KRSNA saath me, calm aur encore sun tu" },
        { time: 13.0, text: "Flow flow me uda diya poora scene" },
        { time: 17.5, text: "Punchlines itne heavy, ultra lean" },
        { time: 22.0, text: "Lunch Break album pe saare track classic" },
        { time: 26.5, text: "Hip hop me ban gaye hum automatic!" }
    ],
    "Akatsuki": [
        { time: 0.0, text: "Seedhe Maut x RAGA - Akatsuki" },
        { time: 4.0, text: "Badal laal, aankhein laal, mission shuru" },
        { time: 9.0, text: "Dilli ki galiyon se nikle ye guru" },
        { time: 14.0, text: "Raga ki awaaz me alag hi wajan" },
        { time: 18.5, text: "TBSM ke bars kare scene ko hajam" },
        { time: 23.0, text: "Akatsuki jaise hum sabpe bhari" },
        { time: 28.0, text: "Khatam kare baat jahan pe bhi aari!" }
    ],
    "Kaanch Ke Ghar": [
        { time: 0.0, text: "Kaanch ke ghar me jo rehte hain..." },
        { time: 4.5, text: "Patthar doosron pe nahi phenka karte" },
        { time: 9.0, text: "Sach bolne se hum nahi darte" },
        { time: 14.0, text: "Jitne bhi the jhoothe sab peeche hatte" },
        { time: 19.5, text: "Seedhe Maut, sach ki ye zabaan" },
        { time: 24.5, text: "Dilli se leke poore desh me samman!" }
    ],
    "Tour Shit": [
        { time: 0.0, text: "Tour Shit! Show ke baad show..." },
        { time: 4.0, text: "Sheher sheher ghume, crowds go whoa!" },
        { time: 8.5, text: "Mic check 1-2, venue pura packed" },
        { time: 13.0, text: "TBSM on stage, energy unmatched" },
        { time: 17.5, text: "Subah Mumbai, shaam ko Bangalore" },
        { time: 22.0, text: "Audience chillaye 'Ek aur! Ek aur!'" }
    ],
    "TT": [
        { time: 0.0, text: "Table Tennis jaise ball idhar udhar" },
        { time: 4.0, text: "Bars back and forth, speed dekh tu darr" },
        { time: 8.5, text: "Calm phenke rhyme, Encore kare catch" },
        { time: 13.0, text: "Scene me na mila koi humse bara match" },
        { time: 17.5, text: "TBSM grind, nonstop round the clock!" }
    ],
    "Bajenge": [
        { time: 0.0, text: "Bajenge! Seedhe Maut ft. Badshah" },
        { time: 4.5, text: "Speaker phatne tak sound badao" },
        { time: 9.0, text: "Dilli ki shaan me haath uthao" },
        { time: 13.5, text: "Commercial ya underground, sabme boss" },
        { time: 18.0, text: "Seedhe Maut Badshah, zero loss!" }
    ],
    "Asal G": [
        { time: 0.0, text: "Asal G... Faris Shafi, Talal Qureshi, Seedhe Maut" },
        { time: 5.0, text: "Borders paar se beats aur bars" },
        { time: 10.0, text: "Faris bole flow me jaise asmaan ke sitare" },
        { time: 15.0, text: "Seedhe Maut laye dilli ke naare" },
        { time: 20.0, text: "Asal G kaun? Real recognizes real!" }
    ],
    "Lunch break": [
        { time: 0.0, text: "Lunch break pe chutti nahi, seedha grind" },
        { time: 4.5, text: "Ek ke baad ek bangers back to back signed" },
        { time: 9.0, text: "TBSM ne badal diya Indian rap culture" },
        { time: 14.0, text: "Pure hustle, no fake vulture!" }
    ],
    "Khush Nahi": [
        { time: 0.0, text: "Khush nahi jab tak manzil na mile..." },
        { time: 5.0, text: "Shakti album se ye geet sune" },
        { time: 10.0, text: "Andar ki aag ko bujhne na de" },
        { time: 15.0, text: "Har ek mushkil ko paar kare" }
    ],
    "11k": [
        { time: 0.0, text: "11K! High voltage flow" },
        { time: 4.0, text: "Currrent daudega taaron me bro" },
        { time: 8.5, text: "Seedhe Maut bangers, unstoppable mode!" }
    ],
    "Teen dost": [
        { time: 0.0, text: "Teen dost... Sez, Calm aur Encore" },
        { time: 5.0, text: "Studio me bandh ke banaye hardcore" },
        { time: 10.0, text: "Nayaab ki ye dosti, sada ke liye locked!" }
    ],
    "Chidiya udd": [
        { time: 0.0, text: "Chidiya udd, tota udd, sapne udd..." },
        { time: 4.5, text: "Pinjre se nikle toh azaad ye rooh" },
        { time: 9.0, text: "Sez ki beat pe Seedhe Maut ka jaadu!" }
    ],
    "Gandi Aulaad": [
        { time: 0.0, text: "Gandi Aulaad, samaj se alag" },
        { time: 4.0, text: "Apne hi dum pe banayi alag chamak" },
        { time: 8.5, text: "Rap ko banaya humne apna naseeb" },
        { time: 13.0, text: "Dilo se jude hain, chahe door ya kareeb!" }
    ],
    "Roshni": [
        { time: 0.0, text: "Roshni dhunde andhero me hum..." },
        { time: 5.0, text: "Sickflip, Ritviz aur Seedhe Maut ka dumm" },
        { time: 10.0, text: "Dhun aisi jo rula de, gaana aisa jo jaga de!" }
    ],
    "Kodak": [
        { time: 0.0, text: "King x Seedhe Maut - Kodak moment" },
        { time: 4.5, text: "Picture perfect bars, no opponent" },
        { time: 9.0, text: "Monopoly Moves, check the scoreboard!" }
    ]
};

// Default fallback generator for any tracks without specific manual timestamps
function getLyricsForTrack(title, artist, album) {
    if (lyricsDatabase[title]) {
        return lyricsDatabase[title];
    }
    // Check partial match
    for (const key in lyricsDatabase) {
        if (title.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(title.toLowerCase())) {
            return lyricsDatabase[key];
        }
    }
    // Formatted standard lyrics vibe for Seedhe Maut track
    return [
        { time: 0.0, text: `Track: ${title}` },
        { time: 4.0, text: `Artist: ${artist}` },
        { time: 8.0, text: `Album: ${album} (TBSM)` },
        { time: 13.0, text: "♪ Dilli se seedha TBSM for life ♪" },
        { time: 20.0, text: "♪ Calm & Encore ABJ on the microphone ♪" },
        { time: 28.0, text: "♪ Hardcore bars and underground energy ♪" },
        { time: 38.0, text: "♪ Listen to the raw essence of Desi Hip Hop ♪" },
        { time: 50.0, text: "♪ TBSM4L • Seedhe Maut Nation ♪" },
        { time: 65.0, text: "♪ Kavi kehna chahte hain... suno dhyaan se ♪" }
    ];
}
