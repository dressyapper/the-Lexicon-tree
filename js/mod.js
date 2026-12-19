let modInfo = {
	name: "The Lexicon Tree",
	author: "me",
	pointsName: "Lexiconal Points",
	modFiles: ["Layers/a.js","Layers/b.js","Layers/c.js","Layers/d.js","Layers/e.js","Layers/f.js","Layers/g.js","Layers/h.js","Layers/i.js","Layers/j.js","Layers/k.js","Layers/l.js","Layers/m.js","Layers/n.js","Layers/o.js","Layers/p.js","Layers/q.js","Layers/r.js","Layers/s.js","Layers/t.js","Layers/u.js","Layers/v.js","Layers/w.js","Layers/x.js","Layers/y.js","Layers/z.js","achievements.js", "tree.js","dev.js","Layers/Sublayers/&.js", "Layers/Sublayers/$.js", "Layers/Sublayers/QM.js", "Layers/Sublayers/^.js","Layers/Sublayers/per.js","Layers/Sublayers/(.js","Layers/Sublayers/).js", "egg.js","sachievements.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal(0), // Used for hard resets and new players
	offlineLimit: Infinity,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "0.0",
	name: "Literally nothing",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v0.0</h3><br>
		- Added things.<br>
		- Added stuff.`

let winText = `Congratulations! You have reached the end and beaten this game, but for now...`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything", "callablefunction"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	let x = true

	if (player.D.mode == "Dawn" && player.offTime && !hasUpgrade("D", 26)) x = false
	if (player.paused) x = false
	
	return x
}

function f(x) {
	return x()
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)


	let gain = new Decimal(1)

	if (hasAchievement("Ach", 15)) gain = gain.times(achievementEffect("Ach", 15))


	if (hasUpgrade("A", 11)) gain = gain.add(1)
	if (hasUpgrade("A", 12)) gain = gain.add(1)
	if (hasUpgrade("A", 14)) gain = gain.times(upgradeEffect("A", 14))
	if (hasUpgrade("A", 15)) gain = gain.times(1.3)
	if (hasUpgrade("A", 16)) gain = gain.times(upgradeEffect("A", 16))
	if (hasUpgrade("A", 22)) gain = gain.times(2.22)
	if (hasUpgrade("A", 24)) gain = gain.times(2)
	if (hasUpgrade("A", 25)) gain = gain.times(3)	

	if (hasUpgrade("B", 11)) gain = gain.times(2)	
	if (hasUpgrade("B", 13)) gain = gain.times(upgradeEffect("B", 13))
	if (hasUpgrade("B", 14)) gain = gain.times(upgradeEffect("B", 14))
	if (hasUpgrade("B", 15)) gain = gain.times(2)	
	if (hasUpgrade("B", 21)) gain = gain.times(upgradeEffect("B", 21))
	gain = gain.times(buyableEffect("B", 11))
	gain = gain.times(layerEffect("C"))
	if (hasUpgrade("B", 23)) gain = gain.times(2)
	if (hasUpgrade("A", 32)) gain = gain.add(upgradeEffect("A", 32))	
	if (hasUpgrade("A", 33)) gain = gain.times(upgradeEffect("A", 33))
	if (hasUpgrade("A", 34)) gain = gain.times(2)
	if (hasMilestone("B", 1)) gain = gain.times(2)
	if (hasMilestone("B", 2)) gain = gain.times(10)
	if (hasMilestone("B", 3)) gain = gain.times(25)
	if (hasMilestone("B", 4)) gain = gain.times(100)
	if (hasMilestone("B", 5)) gain = gain.times(100)
	if (hasUpgrade("A", 42)) gain = gain.times(upgradeEffect("A", 42))
	if (hasUpgrade("A", 44)) gain = gain.times(22)
	if (inChallenge("C", 11) || inChallenge("G", 15)) gain = gain.div(4)
	if (hasChallenge("C", 11)) gain = gain.times(challengeEffect("C", 11))
	if (hasUpgrade("C", 12)) gain = gain.times(1.2)
	if (hasUpgrade("C", 13)) gain = gain.times(10)	
	if (hasAchievement("Ach", 31)) gain = gain.times(achievementEffect("Ach", 31))
	if (hasUpgrade("A", 45)) gain = gain.times(3)
	if (hasUpgrade("A", 46)) gain = gain.times(3)
	if (hasUpgrade("C", 23)) gain = gain.times(upgradeEffect("C", 23))
	if (inChallenge("C", 13) || inChallenge("G", 15)) gain = gain.div(inChallengeEffect("C", 13))
	if (hasUpgrade("C", 24)) gain = gain.times(1e4)	
	if (hasUpgrade("B", 42)) gain = gain.times(30)	
	if (hasUpgrade("B", 43)) gain = gain.times(upgradeEffect("B", 43))
	if (hasChallenge("C", 13)) gain = gain.times(challengeEffect("C", 13))
	if (inChallenge("C", 15) || inChallenge("G", 15)) gain = gain.pow(0.25)
	if (hasChallenge("C", 15)) gain = gain.pow(1.1)
	gain = gain.times(layerEffect("D"))
	if (hasUpgrade("$", 13)) gain = gain.times(tmp.Ach.pointeff)
	if (hasUpgrade("D", 13) && player.D.mode == "Dawn" && player.offTime) gain = gain.div(player.B.points.pow(0.5).times(player.offTime.remain))
	if (hasUpgrade("D", 41)) gain = gain.times(1e3)
	if (hasUpgrade("D", 42)) gain = gain.times(1e3)
	if (hasUpgrade("D", 43)) gain = gain.times(1e3)
	if (hasUpgrade("D", 44)) gain = gain.times(1e3)
	if (hasUpgrade("D", 45)) gain = gain.times(1e3)
	if (hasUpgrade("D", 46)) gain = gain.times(1e3)
	if (player.D.mode == "Dawn") gain = gain.times(new Decimal(2).times(player.D.cycle.add(1)))
	if (player.D.mode == "Dusk" && !player.offTime) gain = gain.div(10)
	if (player.D.mode == "Dusk" && player.offTime) gain = gain.times(new Decimal(5).times(player.D.cycle.add(1)))
	if (player.D.mode == "Dusk" && !player.offTime && hasUpgrade("D", 12)) gain = gain.div(new Decimal(player.A.points).add(1).pow(0.4))
	if (player.D.mode == "Dusk" && player.offTime && hasUpgrade("D", 31)) gain = gain.times(player["&"].points.add(1).times(player.D.cycle.add(1)).log(100).add(1))
	if (player.D.mode == "Dusk" && !player.offTime && hasUpgrade("D", 31)) gain = gain.div(player["&"].points.add(1).log(2).add(1))
	if (player.D.mode == "Dawn" && player.offTime && hasUpgrade("D", 31)) gain = gain.div(player["&"].points.add(1).log(2).add(1))
	if (player.D.mode == "Dawn" && !player.offTime && hasUpgrade("D", 31)) gain = gain.times(player["&"].points.add(1).times(player.D.cycle.add(1)).log(100).add(1))
	if (hasUpgrade("D", 15) && player.D.mode == "Dawn" && player.offTime) gain = gain.div(player.D.points.add(1))
	if (player.E.energizer.lp.gte(1)) gain = gain.times(layerE.earnformula.lp(player.E.energizer.lp))
	if (inChallenge("E", 11)) gain = gain.div(tmp.E.challenges["11"].inChallengeEffect)
	gain = gain.times(layerEffect("E"))
	if (hasUpgrade("E", 23)) gain = gain.times(upgradeEffect("E", 23))
	if (hasUpgrade("E", 26)) gain = gain.times(upgradeEffect("E", 26))
	if (hasUpgrade("E", 34)) gain = gain.pow(1.1)
	if (hasUpgrade("B", 45)) gain = gain.times(20)
	if (hasUpgrade("B", 46)) gain = gain.times(20)
	if (hasUpgrade("A", 52)) gain = gain.times(1e5)
	if (hasUpgrade("E", 35)) gain = gain.pow(1.3)
	gain = gain.times(layerEffect("F"))
	if (inChallenge("G", 11)) {
		gain = gain.div(player.G.anti.lp)
	}
	gain = gain.times(player.G.generators.lp.effect(player.G.generators.lp.level))
	if (inChallenge("G", 12)) {
		gain = gain.div(player.B.points.max(1).times(player.C.points.max(1).times(player.D.points.max(1).times(player.E.points.max(1).times(player.F.points.max(1)).pow(new Decimal(challengeCompletions("G", 12)).add(1.1).pow(7))))))
	}
	if (inChallenge("G", 13)) {
		if (player.B.points.gt(0) || player.C.points.gt(0) || player.D.points.gt(0) || player.E.points.gt(0) || player.F.points.gt(0) || player.F.product.gt(0)) {
			gain = new Decimal(0)
		}
	}
	if (inChallenge("G", 14)) gain = gain.pow(0.05)
	if (inChallenge("G", 14)) {
		if (player.C.points.gt(0) || player.D.points.gt(0) || player.E.points.gt(0) || player.F.points.gt(0) || player.F.product.gt(0)) {
			gain = new Decimal(0)
		}
	}
	if (inChallenge("G", 14)) gain = gain.add(buyableEffect("B", 21))
	if (inChallenge("G", 21)) gain = new Decimal(1)
	if (player.E.energizer.lp.gte(1) && inChallenge("G", 21)) gain = gain.times(layerE.earnformula.lp(player.E.energizer.lp))
	if (inChallenge("G", 22)) gain = gain.pow(0.25)
	if (inChallenge("G", 22)) gain = gain.times(new Decimal("15").pow(player.F.product.add(1).log(2.5).add(1)))
	gain = gain.pow(layerEffect("H"))
	if (hasUpgrade("H", 11)) gain = gain.pow(1.2)
	gain = gain.pow(buyableEffect("H", 11))
	if (hasUpgrade("I", 11)) gain = gain.times(10)
	gain = gain.pow(player["%"] ? new Decimal(player["%"].effect.lp).add(1) : 1)
	if (hasUpgrade("I", 12)) gain = gain.times(upgradeEffect("I", 12))
	if (hasUpgrade("I", 16)) gain = gain.times(upgradeEffect("I", 16))
	if (hasUpgrade("I", 23)) gain = gain.times(1e15)
	if (hasUpgrade("I", 26)) gain = gain.times(1e30)
	if (hasUpgrade("I", 111)) gain = gain.times(upgradeEffect("I",111))
	if (hasUpgrade("I", 112)) gain = gain.times(upgradeEffect("I",112))
	if (hasUpgrade("I", 113)) gain = gain.times(upgradeEffect("I",113))
	if (inChallenge("I", 11)) gain = gain.times(inChallengeEffect("I", 11))
	if (inChallenge("I", 11)) gain = gain.pow(0.01)
	if (inChallenge("I", 12)) gain = gain.times(inChallengeEffect("I", 12))
	if (inChallenge("I", 13)) gain = inChallengeEffect("I", 13)
	if (inChallenge("I", 14)) gain = gain.pow(0.5)

	if (player.D.mode == "Dawn" && hasUpgrade("D", 9991)) gain = new Decimal(0)
	else if (player.D.mode == "Dusk" && hasUpgrade("D", 9991)) gain = gain.pow(25)
	if (inChallenge("I", 15)) gain = gain.pow(layerEffect("H"))
	if (inChallenge("I", 15) && hasUpgrade("H", 11)) gain = gain.pow(1.2)
	if (inChallenge("I", 15) && hasUpgrade("H", 11)) gain = gain.pow(buyableEffect("H", 11))
	if (inChallenge(")", 11)) gain = gain.min(1e10)
	if (inChallenge(")", 11)) gain = gain.times(new Decimal(10).pow(player[")"].energy).pow(Math.min(player[this.layer].resetTime/1000, 1)).min("1.79e308"))
	if (inChallenge(")", 12)) gain = gain.log(1.1)
	if (inChallenge(")", 12)) gain = gain.times(layerEffect(")"))
	if (inChallenge(")", 13)) gain = (layerEffect(")"))
	if (inChallenge("E", 12)) gain = gain.pow(0.01)
	if (inChallenge("E", 12) && hasMilestone("E",2)) gain = gain.pow(1.25)
	if (inChallenge("E", 12) && hasMilestone("E",4)) gain = gain.pow(new Decimal(1).add(challengeEffect("E", 12)))
	




















































	if (player.points.add(gain).gte(new Decimal(2).pow(1024)) && !player.brokeninf) {
		gain = new Decimal(0)
		tmp.reachedInf = true
	}
	else {
		tmp.reachedInf = false
	}

	return gain
}

function getGameSpeed() {
	let x = new Decimal(1)
	
	if (inChallenge("G", 16)) x = new Decimal(1).div(new Decimal(player.G.resetTime).add(1.01).log(2**challengeCompletions("G", 16)+2)).min(1).max(0.001)
	

	if (inChallenge("I", 14)) {
		x = x.div(inChallengeEffect("I", 14))
		if (inChallenge("I", 15) && hasUpgrade("D", 9991) && player.D.mode == "Dawn") x = new Decimal(1)
	}


	if (player.paused) {
		return 0
	}
	else if (player.setSpeed == 1) {
		return x
	}
	else {
		return player.setSpeed
	}

}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { 
	
	return {
		paused: false,
		currentChallenge: false,
		trueTimePlayed: 0,
		switched: [],
		brokeninf: false,
		setSpeed: 1,
		gameview: [],
		hidemilestones: {
			a: false,
			b: false,
		},
		auto: {
			bbuyables: false,
		},
		switchedtominergame: false,
		saves: {
			
		},
		canBuy: {
			upg: true,
			buyable: true,
		}

	}
}

// Display extra things at the top of the page
var displayThings = [
	()=>{
		if (player.paused) {
			return "[DISABLED GENERATION]"
		}
	},
	()=>{
		if (document.URL.split("/")[0] == "file:") {
			return "YOU ARE IN TESTING MODE"
		}
	},
	()=>{
		if (!options.autosave) {
			return "autosave is off"
		}
	},
	()=>{
		if (player.timePlayed < 3600) {
			return "If you cant find your save go validate save"
		}
	}
]

// Determines when the game "ends"
function isEndgame() {
	return player.points.gte(new Decimal("e280000000"))
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(Infinity) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
	if (localStorage.getItem("The-Alphabet-Tree-me") || getModID() != 'The-Lexicon-Tree-me') {
		if (confirm("Are you sure you want to switch to your old Alphabet Tree Save? You could risk losing lots of progress? Otherwise validation will occur as normal.")) {
			localStorage.setItem('The-Lexicon-Tree-me', localStorage.getItem("The-Alphabet-Tree-me"))
			localStorage.setItem('The-Lexicon-Tree-me_options', localStorage.getItem("The-Alphabet-Tree-me_options"))
			location.reload()
		}
	}


	if (Object.keys(player).includes("🥚")) {
		delete player['🥚']
	}
	if (Object.keys(player.infoboxes).includes("🥚")) {
		delete player.infoboxes['🥚']
	}
	if (typeof player.F.productname == "object") {
		player.F.productname = ""
	}
	if (player.gameview.length == 0) {
		player.gameview = [0]
	}
}

function changeUpgSize(size) {
	for (i in document.getElementsByClassName("upg")) {
		document.getElementsByClassName("upg")[i].style.width = size+"px"
		document.getElementsByClassName("upg")[i].style.minHeight = size+"px"
		document.getElementsByClassName("upg")[i].style.height = size+"px"
	}
}

function getHighestUnlockedRow() {
	let highest = 0
	let letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

	  
	for (i in letters.reverse()) {
		const thisletter = letters[i]
		if (player[thisletter] && letters.includes(thisletter)) {
			if (player[thisletter].shown && player[thisletter].total.gte(1)) {
				return thisletter
			}
		}
		
	}

	return highest
}

onkeydown = (ev) => {
	if (ev.key == "t" && document.URL.split("/")[0] == "file:") {
		player.paused = !player.paused
	}
	if (ev.key == "r") {
		player.points = new Decimal(0)
	}
	if (ev.key == "s" && (ev.ctrlKey || ev.metaKey) && document.URL.split("/")[0] == "file:") {
		doPopup("milestone", "Game Saved!", "Saved Game", 2, "white")
		save(true)
	}

}

function offtime(bool) {
	if (hasUpgrade("$", 14) && player.D.auto && hasUpgrade("D", 11)) {
		if (bool) {
			if (player.D.mode != "Dusk") {
				player.D.mode = "Dusk"
			}
		}
		else {
			if (player.D.mode != "Dawn") {
				player.D.mode = "Dawn"
				
			}
		}
	}

	

}

function validateThemes() {
	if (!player || !tmp["Ach"]) return

	let validate = {
		goodluck: hasAchievement("Sach", "99991") && hasAchievement("Sach", "99992") && hasAchievement("Sach", "99993") && hasAchievement("Sach", "99994") && hasAchievement("Sach", "99995") && hasAchievement("Sach", "99996"),

		Alphabet: true,
		Black: hasAchievement("Ach", 13),
		Christmas: hasAchievement("Ach", 26),
		Diamond: hasAchievement("Ach", 41),
		Energized: hasAchievement("Ach", 51),
		Fish: hasAchievement("Ach", 63),
		Galaxy: hasAchievement("Ach", 72),
		Hydrogen: hasAchievement("Ach", 76),
		Infinity: hasAchievement("Ach", 81),
	}

	for (i in validate) {
		if (validate[i] && !themes.includes(i)) {
			addTheme(i)
			doPopup("milestone", "Added "+i, "Theme added", 2, colors[i].background)
		}
	}
}


function forceImport(text = String, reload) {
	player = JSON.parse(atob(text))
	save(true)
	setTimeout(() => {location.reload()}, 100)
}

function onSwitchTab(tab) {
	if (player.switched.length == 10) {
		player.switched.splice(0, 1)
	}

	player.currentTab = tab

	player.switched.push(tab)


	/*if (player.switched[9] == "D" && player.switched[8] == "E" && player.switched[7] == "D" && player.switched[6] == "E") {
		if (Math.random() < 0.1 && !player.egg) {
			showTab('none')
			player.egg = 'show'
		}
	}*/
	
}

function colorSubtract(v1,v2) {
	let c1 = [v1.split(",")[0].slice(4,v1.split(",")[0].length),v1.split(",")[1],v1.split(",")[2].slice(0,v1.split(",")[2].length-1)]
	let c2 = [v2.split(",")[0].slice(4,v2.split(",")[0].length),v2.split(",")[1],v2.split(",")[2].slice(0,v2.split(",")[2].length-1)]


	return "rgb("+(Number(c1[0])-Number(c2[0]))+","+(Number(c1[1])-Number(c2[1]))+","+(Number(c1[2])-Number(c2[2]))+")"
}

function checkIfInChallenge() {
	let x = false
	for (i in player) {
		if (player[i]) {
			for (j in player[i].challenges) {
				if (inChallenge(i, j)) {
					x = true
				}
			}
		}
	}
	player.inChallenge = x
}