import { Level } from "../types";

export const LEVELS: Level[] = [

/* ---------- CHAIN 1 ---------- */
{ id:1,startWord:"CAT",targetWord:"DOT",difficulty:"easy",optimalSteps:2,solution:["CAT","COT","DOT"]},
{ id:2,startWord:"CAT",targetWord:"DOG",difficulty:"easy",optimalSteps:3,solution:["CAT","COT","DOT","DOG"]},
{ id:3,startWord:"CAT",targetWord:"DIG",difficulty:"easy",optimalSteps:4,solution:["CAT","COT","DOT","DOG","DIG"]},
{ id:4,startWord:"CAT",targetWord:"FIG",difficulty:"easy",optimalSteps:5,solution:["CAT","COT","DOT","DOG","DIG","FIG"]},
{ id:5,startWord:"CAT",targetWord:"FIN",difficulty:"easy",optimalSteps:6,solution:["CAT","COT","DOT","DOG","DIG","FIG","FIN"]},
{ id:6,startWord:"CAT",targetWord:"FUN",difficulty:"medium",optimalSteps:7,solution:["CAT","COT","DOT","DOG","DIG","FIG","FIN","FUN"]},
{ id:7,startWord:"CAT",targetWord:"RUN",difficulty:"medium",optimalSteps:8,solution:["CAT","COT","DOT","DOG","DIG","FIG","FIN","FUN","RUN"]},
{ id:8,startWord:"CAT",targetWord:"RAN",difficulty:"medium",optimalSteps:9,solution:["CAT","COT","DOT","DOG","DIG","FIG","FIN","FUN","RUN","RAN"]},
{ id:9,startWord:"CAT",targetWord:"PAN",difficulty:"hard",optimalSteps:10,solution:["CAT","COT","DOT","DOG","DIG","FIG","FIN","FUN","RUN","RAN","PAN"]},
{ id:10,startWord:"CAT",targetWord:"PEN",difficulty:"hard",optimalSteps:11,solution:["CAT","COT","DOT","DOG","DIG","FIG","FIN","FUN","RUN","RAN","PAN","PEN"]},

/* ---------- CHAIN 2 ---------- */
{ id:11,startWord:"COLD",targetWord:"CARD",difficulty:"easy",optimalSteps:2,solution:["COLD","CORD","CARD"]},
{ id:12,startWord:"COLD",targetWord:"WARD",difficulty:"easy",optimalSteps:3,solution:["COLD","CORD","CARD","WARD"]},
{ id:13,startWord:"COLD",targetWord:"WARM",difficulty:"easy",optimalSteps:4,solution:["COLD","CORD","CARD","WARD","WARM"]},
{ id:14,startWord:"COLD",targetWord:"WORM",difficulty:"medium",optimalSteps:5,solution:["COLD","CORD","CARD","WARD","WARM","WORM"]},
{ id:15,startWord:"COLD",targetWord:"WORD",difficulty:"medium",optimalSteps:6,solution:["COLD","CORD","CARD","WARD","WARM","WORM","WORD"]},
{ id:16,startWord:"COLD",targetWord:"WOOD",difficulty:"medium",optimalSteps:7,solution:["COLD","CORD","CARD","WARD","WARM","WORM","WORD","WOOD"]},
{ id:17,startWord:"COLD",targetWord:"GOOD",difficulty:"medium",optimalSteps:8,solution:["COLD","CORD","CARD","WARD","WARM","WORM","WORD","WOOD","GOOD"]},
{ id:18,startWord:"COLD",targetWord:"GOAD",difficulty:"hard",optimalSteps:9,solution:["COLD","CORD","CARD","WARD","WARM","WORM","WORD","WOOD","GOOD","GOAD"]},
{ id:19,startWord:"COLD",targetWord:"GOAT",difficulty:"hard",optimalSteps:10,solution:["COLD","CORD","CARD","WARD","WARM","WORM","WORD","WOOD","GOOD","GOAD","GOAT"]},
{ id:20,startWord:"COLD",targetWord:"BOAT",difficulty:"hard",optimalSteps:11,solution:["COLD","CORD","CARD","WARD","WARM","WORM","WORD","WOOD","GOOD","GOAD","GOAT","BOAT"]},

/* ---------- CHAIN 3 ---------- */
{ id:21,startWord:"HEAD",targetWord:"TEAL",difficulty:"easy",optimalSteps:2,solution:["HEAD","HEAL","TEAL"]},
{ id:22,startWord:"HEAD",targetWord:"TELL",difficulty:"easy",optimalSteps:3,solution:["HEAD","HEAL","TEAL","TELL"]},
{ id:23,startWord:"HEAD",targetWord:"TALL",difficulty:"easy",optimalSteps:4,solution:["HEAD","HEAL","TEAL","TELL","TALL"]},
{ id:24,startWord:"HEAD",targetWord:"TAIL",difficulty:"medium",optimalSteps:5,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL"]},
{ id:25,startWord:"HEAD",targetWord:"BAIL",difficulty:"medium",optimalSteps:6,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL","BAIL"]},
{ id:26,startWord:"HEAD",targetWord:"BALL",difficulty:"medium",optimalSteps:7,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL","BAIL","BALL"]},
{ id:27,startWord:"HEAD",targetWord:"BELL",difficulty:"medium",optimalSteps:8,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL","BAIL","BALL","BELL"]},
{ id:28,startWord:"HEAD",targetWord:"BELT",difficulty:"hard",optimalSteps:9,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL","BAIL","BALL","BELL","BELT"]},
{ id:29,startWord:"HEAD",targetWord:"BOLT",difficulty:"hard",optimalSteps:10,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL","BAIL","BALL","BELL","BELT","BOLT"]},
{ id:30,startWord:"HEAD",targetWord:"COLT",difficulty:"hard",optimalSteps:11,solution:["HEAD","HEAL","TEAL","TELL","TALL","TAIL","BAIL","BALL","BELL","BELT","BOLT","COLT"]},

/* ---------- CHAIN 4 ---------- */
{ id:31,startWord:"TIME",targetWord:"DAME",difficulty:"easy",optimalSteps:2,solution:["TIME","TAME","DAME"]},
{ id:32,startWord:"TIME",targetWord:"DATE",difficulty:"easy",optimalSteps:3,solution:["TIME","TAME","DAME","DATE"]},
{ id:33,startWord:"TIME",targetWord:"DOTE",difficulty:"easy",optimalSteps:4,solution:["TIME","TAME","DAME","DATE","DOTE"]},
{ id:34,startWord:"TIME",targetWord:"NOTE",difficulty:"medium",optimalSteps:5,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE"]},
{ id:35,startWord:"TIME",targetWord:"NONE",difficulty:"medium",optimalSteps:6,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE","NONE"]},
{ id:36,startWord:"TIME",targetWord:"BONE",difficulty:"medium",optimalSteps:7,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE","NONE","BONE"]},
{ id:37,startWord:"TIME",targetWord:"BORE",difficulty:"medium",optimalSteps:8,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE","NONE","BONE","BORE"]},
{ id:38,startWord:"TIME",targetWord:"CORE",difficulty:"hard",optimalSteps:9,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE","NONE","BONE","BORE","CORE"]},
{ id:39,startWord:"TIME",targetWord:"CARE",difficulty:"hard",optimalSteps:10,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE","NONE","BONE","BORE","CORE","CARE"]},
{ id:40,startWord:"TIME",targetWord:"CURE",difficulty:"hard",optimalSteps:11,solution:["TIME","TAME","DAME","DATE","DOTE","NOTE","NONE","BONE","BORE","CORE","CARE","CURE"]},

/* ---------- CHAIN 5 ---------- */
{ id:41,startWord:"LOVE",targetWord:"MOTE",difficulty:"easy",optimalSteps:2,solution:["LOVE","MOVE","MOTE"]},
{ id:42,startWord:"LOVE",targetWord:"MATE",difficulty:"easy",optimalSteps:3,solution:["LOVE","MOVE","MOTE","MATE"]},
{ id:43,startWord:"LOVE",targetWord:"HATE",difficulty:"easy",optimalSteps:4,solution:["LOVE","MOVE","MOTE","MATE","HATE"]},
{ id:44,startWord:"LOVE",targetWord:"HARE",difficulty:"medium",optimalSteps:5,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE"]},
{ id:45,startWord:"LOVE",targetWord:"HARD",difficulty:"medium",optimalSteps:6,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE","HARD"]},
{ id:46,startWord:"LOVE",targetWord:"CARD",difficulty:"medium",optimalSteps:7,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE","HARD","CARD"]},
{ id:47,startWord:"LOVE",targetWord:"CORD",difficulty:"medium",optimalSteps:8,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE","HARD","CARD","CORD"]},
{ id:48,startWord:"LOVE",targetWord:"WORD",difficulty:"hard",optimalSteps:9,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE","HARD","CARD","CORD","WORD"]},
{ id:49,startWord:"LOVE",targetWord:"WORE",difficulty:"hard",optimalSteps:10,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE","HARD","CARD","CORD","WORD","WORE"]},
{ id:50,startWord:"LOVE",targetWord:"GORE",difficulty:"hard",optimalSteps:11,solution:["LOVE","MOVE","MOTE","MATE","HATE","HARE","HARD","CARD","CORD","WORD","WORE","GORE"]},

/* ---------- CHAIN 6 ---------- */
{ id:51,startWord:"STONE",targetWord:"SCORE",difficulty:"easy",optimalSteps:2,solution:["STONE","STORE","SCORE"]},
{ id:52,startWord:"STONE",targetWord:"SHORE",difficulty:"easy",optimalSteps:3,solution:["STONE","STORE","SCORE","SHORE"]},
{ id:53,startWord:"STONE",targetWord:"SHARE",difficulty:"medium",optimalSteps:4,solution:["STONE","STORE","SCORE","SHORE","SHARE"]},
{ id:54,startWord:"STONE",targetWord:"SHIRE",difficulty:"medium",optimalSteps:5,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE"]},
{ id:55,startWord:"STONE",targetWord:"SHINE",difficulty:"medium",optimalSteps:6,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE","SHINE"]},
{ id:56,startWord:"STONE",targetWord:"SPINE",difficulty:"medium",optimalSteps:7,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE","SHINE","SPINE"]},
{ id:57,startWord:"STONE",targetWord:"SPITE",difficulty:"medium",optimalSteps:8,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE","SHINE","SPINE","SPITE"]},
{ id:58,startWord:"STONE",targetWord:"SMITE",difficulty:"hard",optimalSteps:9,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE","SHINE","SPINE","SPITE","SMITE"]},
{ id:59,startWord:"STONE",targetWord:"SMILE",difficulty:"hard",optimalSteps:10,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE","SHINE","SPINE","SPITE","SMITE","SMILE"]},
{ id:60,startWord:"STONE",targetWord:"STILE",difficulty:"hard",optimalSteps:11,solution:["STONE","STORE","SCORE","SHORE","SHARE","SHIRE","SHINE","SPINE","SPITE","SMITE","SMILE","STILE"]},

/* ---------- CHAIN 7 ---------- */
{ id:61,startWord:"CRANE",targetWord:"GRATE",difficulty:"easy",optimalSteps:2,solution:["CRANE","CRATE","GRATE"]},
{ id:62,startWord:"CRANE",targetWord:"GREAT",difficulty:"easy",optimalSteps:3,solution:["CRANE","CRATE","GRATE","GREAT"]},
{ id:63,startWord:"CRANE",targetWord:"GREET",difficulty:"medium",optimalSteps:4,solution:["CRANE","CRATE","GRATE","GREAT","GREET"]},
{ id:64,startWord:"CRANE",targetWord:"GREEN",difficulty:"medium",optimalSteps:5,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN"]},
{ id:65,startWord:"CRANE",targetWord:"GREED",difficulty:"medium",optimalSteps:6,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN","GREED"]},
{ id:66,startWord:"CRANE",targetWord:"BREED",difficulty:"medium",optimalSteps:7,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN","GREED","BREED"]},
{ id:67,startWord:"CRANE",targetWord:"BREAD",difficulty:"medium",optimalSteps:8,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN","GREED","BREED","BREAD"]},
{ id:68,startWord:"CRANE",targetWord:"BROAD",difficulty:"hard",optimalSteps:9,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN","GREED","BREED","BREAD","BROAD"]},
{ id:69,startWord:"CRANE",targetWord:"BROOD",difficulty:"hard",optimalSteps:10,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN","GREED","BREED","BREAD","BROAD","BROOD"]},
{ id:70,startWord:"CRANE",targetWord:"BLOOD",difficulty:"hard",optimalSteps:11,solution:["CRANE","CRATE","GRATE","GREAT","GREET","GREEN","GREED","BREED","BREAD","BROAD","BROOD","BLOOD"]},

/* ---------- CHAIN 8 ---------- */
{ id:71,startWord:"BRICK",targetWord:"BLINK",difficulty:"easy",optimalSteps:2,solution:["BRICK","BRINK","BLINK"]},
{ id:72,startWord:"BRICK",targetWord:"BLING",difficulty:"easy",optimalSteps:3,solution:["BRICK","BRINK","BLINK","BLING"]},
{ id:73,startWord:"BRICK",targetWord:"SLING",difficulty:"medium",optimalSteps:4,solution:["BRICK","BRINK","BLINK","BLING","SLING"]},
{ id:74,startWord:"BRICK",targetWord:"SWING",difficulty:"medium",optimalSteps:5,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING"]},
{ id:75,startWord:"BRICK",targetWord:"SWINE",difficulty:"medium",optimalSteps:6,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING","SWINE"]},
{ id:76,startWord:"BRICK",targetWord:"WHINE",difficulty:"medium",optimalSteps:7,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING","SWINE","WHINE"]},
{ id:77,startWord:"BRICK",targetWord:"WHITE",difficulty:"medium",optimalSteps:8,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING","SWINE","WHINE","WHITE"]},
{ id:78,startWord:"BRICK",targetWord:"WHILE",difficulty:"hard",optimalSteps:9,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING","SWINE","WHINE","WHITE","WHILE"]},
{ id:79,startWord:"BRICK",targetWord:"WHALE",difficulty:"hard",optimalSteps:10,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING","SWINE","WHINE","WHITE","WHILE","WHALE"]},
{ id:80,startWord:"BRICK",targetWord:"SHALE",difficulty:"hard",optimalSteps:11,solution:["BRICK","BRINK","BLINK","BLING","SLING","SWING","SWINE","WHINE","WHITE","WHILE","WHALE","SHALE"]},

/* ---------- CHAIN 9 ---------- */
{ id:81,startWord:"CORN",targetWord:"WARN",difficulty:"easy",optimalSteps:2,solution:["CORN","WORN","WARN"]},
{ id:82,startWord:"CORN",targetWord:"WARM",difficulty:"easy",optimalSteps:3,solution:["CORN","WORN","WARN","WARM"]},
{ id:83,startWord:"CORN",targetWord:"WORM",difficulty:"medium",optimalSteps:4,solution:["CORN","WORN","WARN","WARM","WORM"]},
{ id:84,startWord:"CORN",targetWord:"WORD",difficulty:"medium",optimalSteps:5,solution:["CORN","WORN","WARN","WARM","WORM","WORD"]},
{ id:85,startWord:"CORN",targetWord:"WORK",difficulty:"medium",optimalSteps:6,solution:["CORN","WORN","WARN","WARM","WORM","WORD","WORK"]},
{ id:86,startWord:"CORN",targetWord:"PORK",difficulty:"medium",optimalSteps:7,solution:["CORN","WORN","WARN","WARM","WORM","WORD","WORK","PORK"]},
{ id:87,startWord:"CORN",targetWord:"PARK",difficulty:"medium",optimalSteps:8,solution:["CORN","WORN","WARN","WARM","WORM","WORD","WORK","PORK","PARK"]},
{ id:88,startWord:"CORN",targetWord:"DARK",difficulty:"hard",optimalSteps:9,solution:["CORN","WORN","WARN","WARM","WORM","WORD","WORK","PORK","PARK","DARK"]},
{ id:89,startWord:"CORN",targetWord:"DANK",difficulty:"hard",optimalSteps:10,solution:["CORN","WORN","WARN","WARM","WORM","WORD","WORK","PORK","PARK","DARK","DANK"]},
{ id:90,startWord:"CORN",targetWord:"BANK",difficulty:"hard",optimalSteps:11,solution:["CORN","WORN","WARN","WARM","WORM","WORD","WORK","PORK","PARK","DARK","DANK","BANK"]},

/* ---------- CHAIN 10 ---------- */
{ id:91,startWord:"SAND",targetWord:"SEED",difficulty:"easy",optimalSteps:2,solution:["SAND","SEND","SEED"]},
{ id:92,startWord:"SAND",targetWord:"SEEM",difficulty:"easy",optimalSteps:3,solution:["SAND","SEND","SEED","SEEM"]},
{ id:93,startWord:"SAND",targetWord:"SEAM",difficulty:"medium",optimalSteps:4,solution:["SAND","SEND","SEED","SEEM","SEAM"]},
{ id:94,startWord:"SAND",targetWord:"TEAM",difficulty:"medium",optimalSteps:5,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM"]},
{ id:95,startWord:"SAND",targetWord:"TEAL",difficulty:"medium",optimalSteps:6,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM","TEAL"]},
{ id:96,startWord:"SAND",targetWord:"TELL",difficulty:"medium",optimalSteps:7,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM","TEAL","TELL"]},
{ id:97,startWord:"SAND",targetWord:"TALL",difficulty:"medium",optimalSteps:8,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM","TEAL","TELL","TALL"]},
{ id:98,startWord:"SAND",targetWord:"TAIL",difficulty:"hard",optimalSteps:9,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM","TEAL","TELL","TALL","TAIL"]},
{ id:99,startWord:"SAND",targetWord:"FAIL",difficulty:"hard",optimalSteps:10,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM","TEAL","TELL","TALL","TAIL","FAIL"]},
{ id:100,startWord:"SAND",targetWord:"FOAL",difficulty:"hard",optimalSteps:11,solution:["SAND","SEND","SEED","SEEM","SEAM","TEAM","TEAL","TELL","TALL","TAIL","FAIL","FALL","FOAL"]},

];

// Helper to get level by ID
export function getLevel(id: number): Level | undefined {
  return LEVELS.find(l => l.id === id);
}

// Helper to get next level
export function getNextLevel(currentId: number): Level | undefined {
  const currentIndex = LEVELS.findIndex(l => l.id === currentId);
  return LEVELS[currentIndex + 1];
}
