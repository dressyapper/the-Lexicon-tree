let modInfo = {
	name: "The Lexicon Tree",
	author: "me",
	pointsName: "Lexiconal Points",
	modFiles: ["Layers/a.js","Layers/b.js","Layers/c.js","Layers/d.js","Layers/e.js","Layers/f.js","Layers/g.js","Layers/h.js","Layers/i.js","Layers/j.js","Layers/k.js","Layers/l.js","Layers/m.js","Layers/n.js","Layers/o.js","Layers/p.js","Layers/q.js","Layers/r.js","Layers/s.js","Layers/t.js","Layers/u.js","Layers/v.js","Layers/w.js","Layers/x.js","Layers/y.js","Layers/z.js","achievements.js", "tree.js","dev.js","Layers/Sublayers/&.js", "Layers/Sublayers/$.js", "Layers/Sublayers/QM.js", "Layers/Sublayers/^.js","Layers/Sublayers/per.js","Layers/Sublayers/(.js", "egg.js","sachievements.js"],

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
	if (player.D.mode == "Dawn") gain = gain.times(2)
	if (player.D.mode == "Dusk" && !player.offTime) gain = gain.div(10)
	if (player.D.mode == "Dusk" && player.offTime) gain = gain.times(5)
	if (player.D.mode == "Dusk" && !player.offTime && hasUpgrade("D", 12)) gain = gain.div(new Decimal(player.A.points).add(1).pow(0.4))
	if (player.D.mode == "Dusk" && player.offTime && hasUpgrade("D", 31)) gain = gain.times(player["&"].points.add(1).log(100).add(1))
	if (player.D.mode == "Dusk" && !player.offTime && hasUpgrade("D", 31)) gain = gain.div(player["&"].points.add(1).log(2).add(1))
	if (player.D.mode == "Dawn" && player.offTime && hasUpgrade("D", 31)) gain = gain.div(player["&"].points.add(1).log(2).add(1))
	if (player.D.mode == "Dawn" && !player.offTime && hasUpgrade("D", 31)) gain = gain.times(player["&"].points.add(1).log(100).add(1))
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
		atoms:"eyJ0YWIiOiJvcHRpb25zLXRhYiIsIm5hdlRhYiI6InRyZWUtdGFiIiwidGltZSI6MTc5NzIyNzMyNjU1MCwibm90aWZ5Ijp7fSwidmVyc2lvblR5cGUiOiJUaGUtTGV4aWNvbi1UcmVlLW1lIiwidmVyc2lvbiI6IjAuMCIsInRpbWVQbGF5ZWQiOjQxMTQyODI3LjQyMjA1NzY5LCJrZWVwR29pbmciOnRydWUsImhhc05hTiI6ZmFsc2UsInBvaW50cyI6IjEuNzkwMDAwMDAwMDAwMDU1NWUzMDgiLCJzdWJ0YWJzIjp7ImNoYW5nZWxvZy10YWIiOnt9LCJCIjp7Im1haW5UYWJzIjoiQnV5YWJsZXMifSwiQyI6eyJtYWluVGFicyI6Ik1haW4ifSwiQSI6eyJtYWluVGFicyI6IkF0b21zIn0sIkQiOnsibWFpblRhYnMiOiJEYXl0aW1lIn0sIkFjaCI6eyJtYWluVGFicyI6IkFjaGlldmVtZW50cyJ9LCI/Ijp7Im1haW5UYWJzIjoiPyJ9LCIkIjp7Im1haW5UYWJzIjoiU3RhcnQifSwiJiI6eyJtYWluVGFicyI6IkV4dHJhIn0sIl4iOnsibWFpblRhYnMiOiJeIn0sIkRldiI6eyJtYWluVGFicyI6IkRldiJ9LCJFIjp7Im1haW5UYWJzIjoiRW5lcmdpemVyIn0sIkYiOnsibWFpblRhYnMiOiJUcmFkaW5nIn0sIlNhY2giOnsibWFpblRhYnMiOiJTZWNyZXQgQWNoaWV2ZW1lbnRzIn0sIkciOnsibWFpblRhYnMiOiJHZW5lcmF0b3JzIn0sIkgiOnsibWFpblRhYnMiOiJTdGFydCJ9LCJJIjp7Im1haW5UYWJzIjoiSW5maW5pdHkgVHJlZSJ9LCIlIjp7Im1haW5UYWJzIjoiU3RhcnQifX0sImxhc3RTYWZlVGFiIjoiQSIsInBhdXNlZCI6ZmFsc2UsImN1cnJlbnRDaGFsbGVuZ2UiOmZhbHNlLCJ0cnVlVGltZVBsYXllZCI6NDExNDI4MjcuNDIyMDU3NjksInN3aXRjaGVkIjpbIkEiLCJFIiwiQSIsIkciLCJBIiwib3B0aW9ucy10YWIiLCJBIiwib3B0aW9ucy10YWIiLCJBIiwib3B0aW9ucy10YWIiXSwiYnJva2VuaW5mIjpmYWxzZSwic2V0U3BlZWQiOjEsImhpZGVtaWxlc3RvbmVzIjp7ImEiOmZhbHNlLCJiIjpmYWxzZX0sImF1dG8iOnsiYmJ1eWFibGVzIjp0cnVlfSwic3dpdGNoZWR0b21pbmVyZ2FtZSI6dHJ1ZSwiaW5mb2JveGVzIjp7IkEiOnsic3RhcnQiOmZhbHNlfSwiRCI6eyJpbmZvIjpmYWxzZX0sIiQiOnsiZm9ybWF0IjpmYWxzZX0sIiYiOnsiZm9ybWF0IjpmYWxzZX0sIl4iOnsibWluaWdhbWUiOmZhbHNlfSwiRSI6eyJpbmZvIjpmYWxzZX0sIkYiOnsic3RhcnQiOmZhbHNlfSwiRyI6eyJnZW5lcmF0b3IiOmZhbHNlLCJncHMiOmZhbHNlfSwiSCI6eyJzdGFydCI6ZmFsc2V9LCJJIjp7InN0YXJ0IjpmYWxzZX0sIiUiOnsiZm9ybWF0IjpmYWxzZX19LCJpbmZvLXRhYiI6eyJ1bmxvY2tlZCI6dHJ1ZSwidG90YWwiOiIwIiwiYmVzdCI6IjAiLCJyZXNldFRpbWUiOjQxMTQyODAyLjk0MjE0MDU5LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sIm9wdGlvbnMtdGFiIjp7InVubG9ja2VkIjp0cnVlLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6NDExNDI4MDIuOTQyMTQwNTksImZvcmNlVG9vbHRpcCI6ZmFsc2UsImJ1eWFibGVzIjp7fSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6e30sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6W10sIm1pbGVzdG9uZXMiOltdLCJsYXN0TWlsZXN0b25lIjpudWxsLCJhY2hpZXZlbWVudHMiOltdLCJjaGFsbGVuZ2VzIjp7fSwiZ3JpZCI6e30sInByZXZUYWIiOiIifSwiY2hhbmdlbG9nLXRhYiI6eyJ1bmxvY2tlZCI6dHJ1ZSwidG90YWwiOiIwIiwiYmVzdCI6IjAiLCJyZXNldFRpbWUiOjQxMTQyODAyLjk0MjE0MDU5LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sIkMiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjYuNDU4MzM3NDQ3MTkyMzhlNTciLCJ0b3RhbCI6IjYuNDU4MzM3NDQ3MTkyMzhlNTciLCJiZXN0IjoiNi40NTgzMzc0NDcxOTIzOGU1NyIsInJlc2V0VGltZSI6MjE5LjIwOTkzNDg4NTAwMzE1LCJmb3JjZVRvb2x0aXAiOnRydWUsImJ1eWFibGVzIjp7fSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6e30sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6WyIxMSIsIjEyIiwiMTMiLCIxNCIsIjE1IiwiMTYiLCIyMSIsIjIyIiwiMjMiLCIyNCIsIjI1IiwiMjYiLCIzMSIsIjMyIiwiMzMiLCIzNCJdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6eyIxMSI6MSwiMTIiOjEsIjEzIjoxLCIxNCI6MSwiMTUiOjF9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsInNob3duIjp0cnVlLCJhY3RpdmVDaGFsbGVuZ2UiOm51bGwsInJlYWNoSW5mIjpmYWxzZX0sIkIiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjEuMDc0MDU4MTI1NDE5NzcwN2U5NSIsImF1dG9idXlhYmxlcyI6dHJ1ZSwidG90YWwiOiIxLjA3NDA1ODEyNTQxOTc3MDdlOTUiLCJiZXN0IjoiMS4wNzQwNTgxMjU0MTk3NzA3ZTk1IiwicmVzZXRUaW1lIjoyMTkuMjA5OTM0ODg1MDAzMTUsImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnsiMTEiOiIxMzM1NiIsIjEyIjoiNTkiLCIyMSI6IjAifSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6eyIxMSI6IiIsIjEyIjoiIn0sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6WyIxMSIsIjQ1IiwiMTIiLCI0NiIsIjEzIiwiMTQiLCIxNSIsIjE2IiwiMjEiLCIyMiIsIjIzIiwiMjQiLCIyNSIsIjI2IiwiMzEiLCIzMiIsIjMzIiwiMzQiLCIzNSIsIjM2IiwiNDEiLCI0MiIsIjQzIiwiNDQiXSwibWlsZXN0b25lcyI6WyIxIiwiMiIsIjMiLCI0IiwiNSIsIjYiLCI3IiwiOCJdLCJsYXN0TWlsZXN0b25lIjoiOCIsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsInNob3duIjp0cnVlLCJhY3RpdmVDaGFsbGVuZ2UiOm51bGwsInJlYWNoSW5mIjpmYWxzZX0sIkQiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjMuODc4MzM1OTU3MTg4Mzg0ZTQ1IiwibW9kZSI6IkRhd24iLCJudWh1aCI6dHJ1ZSwidG90YWwiOiIzLjg3ODMzNTk1NzE4ODM4NGU0NSIsImJlc3QiOiIzLjg3ODMzNTk1NzE4ODM4NGU0NSIsInJlc2V0VGltZSI6MzQ0LjUwMzQ5MDQ3OTEwNDUsImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnt9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7IjExIjoiIiwiMTIiOiIifSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbIjEyIiwiMTMiLCIxNCIsIjE1IiwiMjEiLCIyMiIsIjIzIiwiMjQiLCIyNSIsIjI2IiwiMzEiLCIzMiIsIjMzIiwiMzQiLCIzNSIsIjM2IiwiNDEiLCI0MiIsIjQzIiwiNDQiLCI0NSIsIjQ2IiwiNTEiLCI1MiIsIjUzIiwiNTQiLCI1NSIsIjU2IiwiMTEiXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsInNob3duIjp0cnVlLCJhY3RpdmVDaGFsbGVuZ2UiOm51bGwsImRkdW5sb2NrIjp0cnVlLCJhdXRvIjp0cnVlLCJyZWFjaEluZiI6ZmFsc2V9LCJFIjp7InVubG9ja2VkIjp0cnVlLCJwb2ludHMiOiI2LjczODE4MjQ2OTYxMjY3NWUxMTYiLCJlbmVyZ3kiOiIwIiwidG90YWwiOiI2LjczODE4MjQ2OTYxMjY3NWUxMTYiLCJiZXN0IjoiNi43MzgxODI0Njk2MTI2NzVlMTE2IiwicmVzZXRUaW1lIjozNDQuNTAzNDkwNDc5MTA0NSwiZm9yY2VUb29sdGlwIjp0cnVlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnsiMTAiOiIiLCIxMSI6IiIsIjEyIjoiIiwiMTMiOiIiLCIxNCI6IiIsIjk5OTEiOiIiLCI5OTkyIjoiIiwiMTAwMDEiOiIiLCIxMDAwMiI6IiIsIjEwMDAzIjoiIn0sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6WyIyMSIsIjMxIiwiMTEiLCIzMiIsIjEyIiwiMTMiLCIxNCIsIjE1IiwiMTYiLCIzMyIsIjIyIiwiMzQiLCIyMyIsIjM1IiwiMjQiLCIyNSIsIjI2IiwiMzYiXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnsiMTEiOjEwMn0sImdyaWQiOnt9LCJwcmV2VGFiIjoiIiwic2hvd24iOnRydWUsImFjdGl2ZUNoYWxsZW5nZSI6bnVsbCwiaW5wdXQiOiIxIiwiZW5lcmdpemVyIjp7ImxwIjoiMjUwMDAzIiwiYSI6IjQwMDA0IiwiYiI6IjI1MDQiLCJjIjoiNDA0IiwiZCI6IjEwNCJ9LCJlbmVyZ3lnYWxheHkiOiIwIiwiRUdyZXEiOiIxMDAwMDAwMCIsIkVHZWZmZWN0IjoiMSIsImF1dG9lbndoZW5wZXJwIjpmYWxzZSwicmVhY2hJbmYiOmZhbHNlLCJhdXRvZW53aGVucmVzZXQiOnRydWV9LCJBIjp7InVubG9ja2VkIjp0cnVlLCJwb2ludHMiOiIxLjc5MDAwMDAwMDAwMDA1NTVlMzA4IiwidG90YWwiOiIyLjg1NjkzNjcwMzEyMTU5N2UzMTgiLCJiZXN0IjoiMi43MjcwNTk3NjQ2MzYyMzhlMzE4IiwicmVzZXRUaW1lIjozLjMwMDk5OTk5OTk5OTk5OTMsImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnsiMTEiOiIyMDAiLCIxMiI6IjAifSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6eyIxMSI6IiJ9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOlsiMTEiLCI1MiIsIjk5OTEiLCIxMiIsIjUzIiwiMTMiLCIxNCIsIjE1IiwiMTYiLCIyMSIsIjIyIiwiMjMiLCIyNCIsIjI1IiwiMzEiLCIyNiIsIjMyIiwiMzMiLCIzNCIsIjM1IiwiMzYiLCI0MSIsIjQyIiwiNDMiLCI0NCIsIjQ1IiwiNDYiLCI1MSJdLCJtaWxlc3RvbmVzIjpbIjEiLCIyIiwiMyJdLCJsYXN0TWlsZXN0b25lIjoiMyIsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsImFjdGl2ZUNoYWxsZW5nZSI6bnVsbCwic2hvd24iOnRydWUsInJlYWNoSW5mIjp0cnVlLCJhdG9tcyI6IjEwIn0sIkgiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjAiLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6NTAyOS4yOTU4NDI0NDgyMjMsImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnsiMTEiOiIwIiwiMTIiOiIwIn0sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnsiMTEiOiIifSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsInNob3duIjp0cnVlLCJhY3RpdmVDaGFsbGVuZ2UiOm51bGwsInJlYWNoSW5mIjpmYWxzZX0sIkYiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjE5IiwiZm9yY2UiOiIwIiwidG90YWwiOiIxOSIsImJlc3QiOiIxOSIsInJlc2V0VGltZSI6MzI0Ljk1MzQ5MDQ3OTEwMzIsImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnsiMTEiOiI3MiJ9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7IjExIjoiIiwiMTIiOiIiLCIxMyI6IiIsIjIxIjoiIiwiMjIiOiIiLCIyMyI6IiIsIjMxIjoiIiwiNDEiOiIifSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbIjExIiwiNTEiLCI1MiIsIjUzIiwiNTQiLCIxMiIsIjEzIiwiMTQiLCIxNSIsIjE2IiwiMjEiLCIyMiIsIjIzIiwiMjQiLCIyNSIsIjI2IiwiMzEiLCIzMiIsIjMzIiwiMzQiLCIzNSIsIjM2IiwiNDEiLCI0MiIsIjQzIiwiNDQiLCI0NSIsIjQ2IiwiNjEiLCI2MiIsIjYzIiwiNjQiLCI2NSIsIjY2Il0sIm1pbGVzdG9uZXMiOltdLCJsYXN0TWlsZXN0b25lIjpudWxsLCJhY2hpZXZlbWVudHMiOltdLCJjaGFsbGVuZ2VzIjp7fSwiZ3JpZCI6e30sInByZXZUYWIiOiIiLCJwcm9kdWN0IjoiNS4xNjk1MjA3OTA2MDk1NzJlNzEiLCJwcm9kdWN0bmFtZSI6IlByb2R1Y3RzIiwiZ2VuZXJhdGlvbiI6IjEuNDEzNzg1NTY0NjMwNDUyNWU2MCIsInJhdGUiOiIwLjAwMDA0MTk0ODc4MjkxNjg3OTA5Iiwic2hvd24iOnRydWUsImFjdGl2ZUNoYWxsZW5nZSI6bnVsbCwiZW5lcmd5ZHJpbmsiOiI2Ljc5NTMwMDUxMDYzMTk1NWUyMCIsImVuYWJsZWRyb2JvdHMiOnRydWUsImN1cnJlbnRUcmFkaW5nIjpbXSwibWF4Q29tcGFuaWVzIjoyLCJjb21wYW5pZXMiOlsiQ3JlYXRpb25QbGF6YSIsIkJhcmdpblRlYW0iLCJEaXZlcnNlQ29ycG9yYXRpb24iXSwiQ2NvbnZlcnRlciI6IkMiLCJDY29udmVydFBlcmNlbnQiOiIwLjUiLCJ1bmxvY2tlZEVGIjp0cnVlLCJmYWtlZmFjdG9yaWVzIjoiMjYuMiIsImZha2VmYWN0b3JpZXNjb252ZXJzaW9uIjoiMC4xIiwicmVhY2hJbmYiOmZhbHNlfSwiRyI6eyJ1bmxvY2tlZCI6dHJ1ZSwicG9pbnRzIjoiMCIsImdlbmVyYXRvcnMiOnsibHAiOnsiYW10IjoiMCIsImxldmVsIjoiMCIsInBvd2VyIjoiMCIsImJhc2UiOiIxMDAwMSIsInJlcSI6IjEwMCJ9LCJhIjp7ImFtdCI6IjAiLCJsZXZlbCI6IjQ5NjIiLCJwb3dlciI6IjQ5NjMxMS41MTUzNDkwMzczIiwiYmFzZSI6IjIuNjAyMzI3NzQ3NjQyOTM3ZTI5IiwicmVxIjoiMTAwIn0sIiYiOnsiYW10IjoiMCIsImxldmVsIjoiMCIsInBvd2VyIjoiMCIsImJhc2UiOiIyLjU5Mzc0MjQ2MDA5OTk5OGUyNSIsInJlcSI6IjEwMDAifSwiYiI6eyJhbXQiOiIwIiwibGV2ZWwiOiIwIiwicG93ZXIiOiIwIiwiYmFzZSI6IjIuNTkzNzQyNDYwMDk5OTk4ZTI2IiwicmVxIjoiMTAwMDAifSwiYyI6eyJhbXQiOiIwIiwibGV2ZWwiOiIwIiwicG93ZXIiOiIwIiwiYmFzZSI6IjIuNTkzNzQyNDYwMDk5OTk4ZTI3IiwicmVxIjoiMTAwMDAwIn0sImQiOnsiYW10IjoiMCIsImxldmVsIjoiMCIsInBvd2VyIjoiMCIsImJhc2UiOiIyLjU5Mzc0MjQ2MDA5OTk5OGUyOCIsInJlcSI6IjEwMDAwMDAifSwiZSI6eyJhbXQiOiIwIiwibGV2ZWwiOiIwIiwicG93ZXIiOiIwIiwiYmFzZSI6IjIuNTkzNzQyNDYwMDk5OTk4ZTMwIiwicmVxIjoiMTAwMDAwMDAifSwiZiI6eyJhbXQiOiIwIiwibGV2ZWwiOiIwIiwicG93ZXIiOiIwIiwiYmFzZSI6IjIuNTkzNzQyNDYwMDk5OTk4ZTMxIiwicmVxIjoiMTAwMDAwMDAwIn19LCJncHMiOiI0OTYyOTAuODc4NTYyNDA4OTciLCJleHBncHMiOiIxLjYxMTc2NDU2NTg5MDc3NzUiLCJnZW5idXlhYmxlaWQiOnsibHAiOjExLCJhIjoxMiwiJiI6MTMsImIiOjE0LCJjIjoxNSwiZCI6MTYsImUiOjIxLCJmIjoyMn0sImFudGkiOnsibHAiOiIxIiwiJiI6IjAifSwidG90YWwiOiIzIiwiYmVzdCI6IjMiLCJyZXNldFRpbWUiOjM0NC41MDM0OTA0NzkxMDQ1LCJmb3JjZVRvb2x0aXAiOnRydWUsImJ1eWFibGVzIjp7IjExIjoiMCIsIjEyIjoiMCIsIjEzIjoiMCIsIjE0IjoiMCIsIjE1IjoiMCIsIjE2IjoiMCIsIjIxIjoiMCIsIjIyIjoiMCJ9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7fSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbIjExIiwiMTIiLCIxMyIsIjQxIiwiNDIiLCI0MyIsIjQ0IiwiNDUiLCI0NiJdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6eyIxMSI6MCwiMTIiOjUsIjEzIjowLCIxNCI6MCwiMTUiOjAsIjE2IjowLCIyMSI6MCwiMjIiOjB9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsInNob3duIjp0cnVlLCJhY3RpdmVDaGFsbGVuZ2UiOm51bGx9LCJJIjp7InVubG9ja2VkIjp0cnVlLCJwb2ludHMiOiIyOTIyMzYzMjUzMS41MzYyMzIiLCJpbmZnYWluIjoiMy4zNzAyMDcxNTAwODAwMDdlMTgiLCJpbmZpbml0aWVzIjoiMS42OTEzMjUxMzIzODAxMTU3ZTIyIiwidG90YWwiOiIzLjc0MTE0NzAxNDEyNzkyNWUzODMiLCJiZXN0IjoiMy43NDExNDcwMTQxMjc5MjVlMzgzIiwicmVzZXRUaW1lIjo1MDI5LjI5NTg0MjQ0ODIyMywiZm9yY2VUb29sdGlwIjpmYWxzZSwiYnV5YWJsZXMiOnsiMTEiOiIzNCIsIjEyIjoiMTAifSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6eyIxMSI6IiIsIjIxIjoiIiwiMjIiOiIiLCIyMyI6IiIsIjMxIjoiIiwiOTk5MSI6IiJ9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOlsxMSwxMiwxMywxNCwxNSwxNiwyMSwyMiwyMywyNCwyNSwyNiwxMDEsMTEyLDExMywxMTEsMTIyLDEyMywxMjEsMTMxLDE0MSwxNTIsMTQyLDE1MywxNTQsMTUxLDE2MywxNjIsMTYxLDE2NCwxNjUsMTcxLDE4MSwxOTFdLCJtaWxlc3RvbmVzIjpbIjEiLCIyIiwiMyJdLCJsYXN0TWlsZXN0b25lIjoiMyIsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnsiMTEiOjEsIjEyIjoxLCIxMyI6MSwiMTQiOjEsIjE1IjoxfSwiZ3JpZCI6e30sInByZXZUYWIiOiIiLCJzaG93biI6dHJ1ZSwiYWN0aXZlQ2hhbGxlbmdlIjpudWxsLCJpbmZpbml0eXRpbWUiOjgxMTM4NjIzNi43NjQzMTkzLCJ0cmVlcG9pbnRzIjoiMzIzNDkiLCJ0cmVlZmluaXRpZXMiOiIzOTEyNyIsInRwZ2FpbiI6IjM2MzgiLCJ0ZmdhaW4iOiI1MzY5IiwiZW5jaGFudGVkIjp7InRpbWUiOiIxMiIsImNvbXByZXNzZWQiOiI0IiwiaW5maW5pdHkiOiIxNSJ9LCJ0b3RhbGVuY2hhbnRlZCI6eyJ0aW1lIjoiNTkiLCJjb21wcmVzc2VkIjoiNzUiLCJpbmZpbml0eSI6IjExMiJ9LCJpdG11bHQiOjI1MjAwLCJmZWF0dXJlIjp7ImEiOnRydWUsImIiOmZhbHNlLCJjIjpmYWxzZSwiZCI6ZmFsc2UsImUiOmZhbHNlLCJmIjpmYWxzZSwiZyI6ZmFsc2UsImgiOmZhbHNlfX0sImJsYW5rIjp7InVubG9ja2VkIjp0cnVlLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6NDExNDI4MDIuOTQyMTQwNTksImZvcmNlVG9vbHRpcCI6ZmFsc2UsImJ1eWFibGVzIjp7fSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6e30sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6W10sIm1pbGVzdG9uZXMiOltdLCJsYXN0TWlsZXN0b25lIjpudWxsLCJhY2hpZXZlbWVudHMiOltdLCJjaGFsbGVuZ2VzIjp7fSwiZ3JpZCI6e30sInByZXZUYWIiOiIifSwidHJlZS10YWIiOnsidW5sb2NrZWQiOnRydWUsInRvdGFsIjoiMCIsImJlc3QiOiIwIiwicmVzZXRUaW1lIjo0MTE0MjgwMi45NDIxNDA1OSwiZm9yY2VUb29sdGlwIjpmYWxzZSwiYnV5YWJsZXMiOnt9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7fSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiJ9LCJEZXYiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjAiLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6NDA1NjExOTguMTIxNjA1LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbIjExIl0sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiJ9LCJBY2giOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjUwIiwidG90YWwiOiIwIiwiYmVzdCI6IjUwIiwicmVzZXRUaW1lIjo0MTE0MjgwMi45NDIxNDA1OSwiZm9yY2VUb29sdGlwIjp0cnVlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbMTEsMTIsMTMsMTQsMTUsMTYsMjEsMjIsMjMsMjQsMjUsMjYsMzEsMzIsMzMsMzQsMzUsMzYsNDEsNDIsNDMsNDQsNDUsNDYsNTEsNTIsNTMsNTQsNTUsNTYsNjEsNjIsNjMsNjQsNjUsNjYsNzEsNzIsNzMsNzQsNzUsNzYsIjgxIiwiODMiLCI4NCIsIjgyIiwiODYiLCI5MSIsIjg1IiwiOTIiXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sIiYiOnsidW5sb2NrZWQiOnRydWUsInNob3duIjp0cnVlLCJwb2ludHMiOiI2LjU2MTI3MzUzMDYyMzgxOWUxMDMwIiwia2VlcCI6eyJ1cGdzIjpbXX0sInVubG9ja2VkZXh0cmEiOmZhbHNlLCJyZXNldHJvdyI6MywidG90YWwiOiI5LjYzNTM2NzQzMTEyMjI4M2UxMDI5IiwiYmVzdCI6IjYuNTYxMjczNTMwNjIzODE5ZTEwMzAiLCJyZXNldFRpbWUiOjIxOS4yMDk5MzQ4ODUwMDMxNSwiZm9yY2VUb29sdGlwIjp0cnVlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOlsxMSwxMiwxMywxNCwxNSw3MSw3Miw3Myw3NCw4MSw4MiwxNiwyMSw4Myw4NCxudWxsLDIyLDkxXSwibWlsZXN0b25lcyI6WyIxIiwiMiJdLCJsYXN0TWlsZXN0b25lIjoiMiIsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsImFjdGl2ZUNoYWxsZW5nZSI6bnVsbH0sIiQiOnsidW5sb2NrZWQiOnRydWUsInNob3duIjp0cnVlLCJwb2ludHMiOiIzMC41Mzk5OTk5OTk5OTk5NjQiLCJ0b3RhbCI6IjM1LjI5IiwiYmVzdCI6IjI5MS41Mzk5OTk5OTk5OTk5NiIsInJlc2V0VGltZSI6NDExNDI4MDIuOTQyMTQwNTksImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnt9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7IjExIjoiIn0sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6WzExLDIxLDE1LDE0LDIzLDIyLDEyLDEzLDE2XSwibWlsZXN0b25lcyI6WyIxIl0sImxhc3RNaWxlc3RvbmUiOiIxIiwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIiwiaW5maW5pdGllZCI6ZmFsc2V9LCI/Ijp7InVubG9ja2VkIjp0cnVlLCJwb2ludHMiOiIwIiwidG90YWwiOiIwIiwiYmVzdCI6IjAiLCJyZXNldFRpbWUiOjQxMTQyODAyLjk0MjE0MDU5LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sIlNhY2giOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjAiLCJ4Ijp0cnVlLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6NjYwNDU2OS4wMTM3NTkxNjIsImZvcmNlVG9vbHRpcCI6dHJ1ZSwiYnV5YWJsZXMiOnsiMTEiOiIyNCJ9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7IjExIjoiIn0sInNwZW50T25CdXlhYmxlcyI6IjAiLCJ1cGdyYWRlcyI6W10sIm1pbGVzdG9uZXMiOltdLCJsYXN0TWlsZXN0b25lIjpudWxsLCJhY2hpZXZlbWVudHMiOlsiOTk5OTEiLCI5OTk5MCIsIjk5OTkzIiwiMTEiLCI5OTk5MiIsIjEyIl0sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsImx1Y2tkaXYiOjEuMjY5NzM0NjQ4NTMxOTE0OH0sIl4iOnsidW5sb2NrZWQiOnRydWUsInNob3duIjp0cnVlLCJwb2ludHMiOiIwIiwidHJ1ZWNsaWNrcyI6IjQ5ODE2IiwidG90YWwiOiIzLjIzOTk5OTk5OTk5OTE1NzhlMzEwIiwiYmVzdCI6IjUuMzk5OTk5OTk5OTk5MzAwNWUzMDgiLCJyZXNldFRpbWUiOjQwNzI1NDk3LjU1MzY4NDI4LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6eyIxMSI6IjAifSwibm9SZXNwZWNDb25maXJtIjpmYWxzZSwiY2xpY2thYmxlcyI6eyIxMSI6IiIsIjEyIjoiIiwiMjEiOiIiLCIyMiI6IiIsIjIzIjoiIiwiMzEiOiIifSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6WyIxIiwiMiJdLCJsYXN0TWlsZXN0b25lIjoiMiIsImFjaGlldmVtZW50cyI6WyIxMSIsIjEyIiwiMTMiLCIxNCJdLCJjaGFsbGVuZ2VzIjp7fSwiZ3JpZCI6e30sInByZXZUYWIiOiIiLCJvcmUiOnsibWF4aGVhbHRoIjoiMTUiLCJoZWFsdGgiOiIxMSIsInRleHQiOiJqdSJ9LCJkYW1hZ2UiOiIxIn0sIiUiOnsidW5sb2NrZWQiOnRydWUsInNob3duIjp0cnVlLCJib29zdHVubG9jayI6eyJscCI6dHJ1ZSwiYSI6dHJ1ZSwiJiI6dHJ1ZSwiYiI6dHJ1ZSwiYyI6dHJ1ZSwiZCI6dHJ1ZSwiZSI6dHJ1ZSwiZiI6dHJ1ZSwiZyI6dHJ1ZSwiaCI6dHJ1ZSwiaSI6dHJ1ZX0sImJvb3N0Ijp7ImxwIjoiMzAwIiwiYSI6IjMwMCIsIiYiOiIzMDAiLCJiIjoiMzAwIiwiYyI6IjMwMCIsImQiOiIzMDAiLCJlIjoiMzAwIiwiZiI6IjMwMCIsImciOiIzMDAiLCJoIjoiMzAwIiwiaSI6IjMwMCJ9LCJlZmZlY3QiOnsibHAiOiIwLjE5NTg4NzM4MTM2ODUzNzA2IiwiYSI6IjY0LjE3NDQ3MjQxOTY3Mzk4IiwiJiI6IjIuMDA3ODg5MjY1MDQzNjg3ZTc1IiwiYiI6IjAuMDI0Nzg1NjY0OTU1OTM4NDM1IiwiYyI6IjY3MC45ODUyMjk2NTgyOTM3IiwiZCI6IjkwMDAwLjAwMDAwMDAwMDA3IiwiZSI6IjMiLCJmIjoiMS41IiwiZyI6IjAuNDY1MjQwNTE0NDQ2MTYxMiIsImgiOiIwLjM3MTc4NDk3NDMzOTA3NjUiLCJpIjoiMzAifSwicG9pbnRzIjoiNDI1OTQ4OTQ0ODYyLjg1NTM1IiwidG90YWwiOiI0MjU5NDg5NTkzNDkuNTMzIiwiYmVzdCI6IjQyNTk0ODk0NDg2Mi44NTUzNSIsInJlc2V0VGltZSI6MTM1NjI3LjAyMzM3NTExMDE1LCJmb3JjZVRvb2x0aXAiOnRydWUsImJ1eWFibGVzIjp7IjExIjoiNDAiLCIxMiI6IjEwIn0sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnsiMTEiOiIiLCIyMSI6IiIsIjMxIjoiIiwiNDEiOiIiLCI1MSI6IiIsIjYxIjoiIiwiNzEiOiIiLCI4MSI6IiIsIjkxIjoiIiwiMTAxIjoiIiwiMTExIjoiIiwiOTk5OTEiOiIifSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6WyIyIiwiMSIsIjMiLCI0IiwiNSIsIjYiLCI3IiwiOCIsIjkiLCIxMCIsIjExIiwiMTIiLCIxMyIsIjE0IiwiMTUiLCIxNiIsIjE3Il0sImxhc3RNaWxlc3RvbmUiOiIxNyIsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsImFtdGNhcCI6IjMwMCIsInBlcmNlbnNpb24iOiIxIiwidG90YWxwZXJjZW5zaW9uIjoiNDIiLCJyZXNldHMiOiI0MiIsImZvcm11bGFleHAiOiIxLjE0OTgzOTE3ODY3NjkyODkifSwiY3VycmVudFRyYWRpbmciOltdLCJnYW1lU3BlZWQiOiIxIiwiY3VycmVudFRhYiI6Im9wdGlvbnMtdGFiIiwiaW5DaGFsbGVuZ2UiOmZhbHNlfQ=="
	}
}}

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