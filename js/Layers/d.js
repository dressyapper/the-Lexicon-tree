addLayer("D", {
    name: "D", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "D", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        mode: "Nil",
        nuhuh: false,
        ddunlock: false,
        accel: new Decimal(0),
        totalaccel: new Decimal(0),
        cycle: new Decimal(0),

        cycletime: 86400,
        cycleper: 0,
    }},
    color: "rgb(0, 255, 0)",
    requires() {
        let req = new Decimal(1000)
        return req
    },
    update(diff) {
        if (player.I.feature.d && player.D.totalaccel.gt(0)) {
            if (player.D.cycleper + diff/player.D.cycletime >= 1) {
                player.D.cycleper = 0
                player.D.cycle = player.D.cycle.add(tmp.D.cyclegain)
            }
            else {
                player.D.cycleper += diff/player.D.cycletime
            }
        }


    
        if (hasUpgrade("&", 14) && !(inChallenge("C", 14) || inChallenge("G", 15))) {
            let autoupg = [11,12,13,14,15,21,22,23,24,25,26,31,32,33,34,35,36,41,42,43,44,45,46,51,52,53,54,55,56,9991]
            for (i in autoupg) {
                if (canAffordUpgrade("D", autoupg[i])) {
                    buyUpgrade("D", autoupg[i])
                }
            }
        }





    },
    cyclegain() {
        let c = new Decimal(1)

        if (player.D.cycletime <= 0.05) {
            c = new Decimal(0.05).div(player.D.cycletime)
        }

        if (hasUpgrade("D", 66)) c = c.times(4)


        

        if (player.D.cycle.gte(30000)) {
            c = c.div(player.D.cycle.div(30000).pow(2))
        }

        return c
    }, // Can be a function that takes requirement increases into account
    resource: "D", // Name of prestige currency
    baseResource: "C", // Name of resource prestige is based on
    baseAmount() {return player.C.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade("D", 25)) mult = mult.times(1.2)
        if (hasUpgrade("D", 26)) mult = mult.times(1.3)
        if (player.E.energizer.d.gte(1)) mult = mult.times(layerE.earnformula.d(player.E.energizer.d))
        if (hasUpgrade("F", 35)) mult = mult.times(upgradeEffect("F", 35))
        if (layerF.isTrading("DiverseCorporation")) mult = mult.times(layerF.effect("DiverseCorporation"))
        if (hasUpgrade("F", 52)) mult = mult.times(10)
        mult = mult.times(player.G.generators.d.effect(player.G.generators.d.level).max(1))
        if (inChallenge("G", 21)) mult = new Decimal(1)
        if (inChallenge("G", 21) && player.E.energizer.d.gte(1)) mult = mult.times(layerE.earnformula.d(player.E.energizer.d))
        if (hasUpgrade("H", 15)) mult = mult.pow(1.04)
        mult = mult.pow(buyableEffect("H", 12))
        if (hasUpgrade("I", 11)) mult = mult.times(10)
        if (hasUpgrade("I", 13)) mult = mult.times(upgradeEffect("I", 13))
        if (hasUpgrade("I", 23)) mult = mult.times(1e15)
        if (hasUpgrade("I", 121)) mult = mult.times(upgradeEffect("I", 121))
        if (player.I.feature.a) mult = mult.times(tmp.A.atomeff)
        if (inChallenge("E", 12)) mult = mult.pow(0.01)
        
        if (player[this.layer].reachInf && !player.breakInf) mult = new Decimal(0)
        return mult
    },
    reachedinf() {
        if (player[this.layer].points.gte(1.79e308)) {
            player[this.layer].points = new Decimal(1.79e308)
            player[this.layer].reachInf = true
        }
        else {
            player[this.layer].reachInf = false
        }
    },
    directMult() {
        mult = new Decimal(1)
        if (hasUpgrade("D", 33)) mult = mult.times(2)
        if (hasUpgrade("D", 35)) mult = mult.times(5)
        if (hasUpgrade("D", 56)) mult = mult.times(5)

        if (hasUpgrade("D", 15) && player.D.mode == "Dusk" && !player.offTime) mult = mult.pow(0.5)
        //mult = mult.times(layerEffect("E"))
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    onPrestige() {
        player.D.ddunlock = true
        if (player.D.mode != "Nil") {
            player.D.mode == "Nil"
        }
    },
    passiveGeneration() {
        let pg = new Decimal(0)

        if (hasUpgrade("D", 15) && player.D.mode == "Dawn" && !player.offTime) {pg = new Decimal(0.5)}
        if (hasUpgrade("D", 15) && player.D.mode == "Dusk" && player.offTime) {pg = new Decimal(0.75)}
        if (hasUpgrade("E", 22)) pg = pg.add(0.25)
        if (hasUpgrade("I", 14)) pg = pg.add(0.1)

        if (player[this.layer].reachInf && !player.breakinf) cangen = false
        return pg
    },
    autoUpgrade() {
        return false
    },
    /*effectDescription() {
        return ""
    },*/
    branches: ["C"],
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "d", description: "D: Reset for D", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){
        if (player.C.points.gte(500) && hasChallenge("C", 15)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    }, 
    cap() {
        let cap = new Decimal(100000)

        cap = cap.times((new Decimal(player["%"] ? new Decimal(player["%"].effect.d).add(1) : 1)))

        return cap
    },
    effect() {
        let effect = new Decimal(1.15).pow(player.D.total)
        if (effect.gte(tmp.D.cap)) {
            effect = new Decimal(tmp.D.cap).add(new Decimal(10).pow(player.D.total.pow(0.01)))
            return effect
        }
        else {
            return effect
        }
    },
    effectDescription() {
        if (tmp.D.effect.gte(tmp.D.cap)) {
            return "but your total D boosts LP by "+format(this.effect())+"x (SUPERCAPPED)"
        }
        else {
            return "but your total D boosts LP by "+format(this.effect())+"x"
        }
        

    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = ["nuhuh"]


        layerDataReset(this.layer, keep)
        player.D.mode = "Nil"

    
    },
    upgrades: {
        11: {
            title: "Dawn and Dusk",
            description: "Unlock something...",
            cost: new Decimal(0),
            unlocked() {return player.D.total.gte(1) || hasUpgrade("D", 11)},
            onPurchase() {
                player.D.ddunlock = true
            }
            
        },
        12: {
            title: "AD",
            description() {
                if (hasAchievement("Ach", 74)) {
                    return "Add effects relating to A in Daytime & more upgrades"
                }
                else {
                    return "Add effects relating to A in Daytime & more upgrades, (you must have all row 2 upgrades to buy)"
                }
            },
            cost: new Decimal(10),
            canAfford() {return hasUpgrade("D", 21) && hasUpgrade("D", 22) && hasUpgrade("D", 23) && hasUpgrade("D", 24) && hasUpgrade("D", 25) && hasUpgrade("D", 26) || hasAchievement("Ach", 74)},
            unlocked() {return hasUpgrade("D", 11) || hasAchievement("Ach", 74)},
        },
        13: {
            title: "BD",
            description() {
                if (hasAchievement("Ach", 74)) {
                    return "Add effects relating to B in Daytime & more upgrades"
                }
                else {
                    return "Add effects relating to B in Daytime & more upgrades (you must have all row 3 upgrades to buy)"
                }
            },
            cost: new Decimal(100),
            unlocked() {return hasUpgrade("D", 12) || hasAchievement("Ach", 74)},
            canAfford() {return hasUpgrade("D", 31) && hasUpgrade("D", 32) && hasUpgrade("D", 33) && hasUpgrade("D", 34) && hasUpgrade("D", 35) && hasUpgrade("D", 36) || hasAchievement("Ach", 74)},
        },
        14: {
            title: "CD",
            description() {
                if (hasAchievement("Ach", 74)) {
                    return "Add effects relating to C in Daytime & more upgrades"
                }
                else {
                    return "Add effects relating to C in Daytime & more upgrades (you must have all row 4 upgrades to buy)"
                }
            },
            cost: new Decimal(1000),
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
            canAfford() {return hasUpgrade("D", 41) && hasUpgrade("D", 42) && hasUpgrade("D", 43) && hasUpgrade("D", 44) && hasUpgrade("D", 45) && hasUpgrade("D", 46) || hasAchievement("Ach", 74)},
        },
        15: {
            title: "DD",
            description() {
                if (hasAchievement("Ach", 74)) {
                    return "Add effects relating to D in Daytime"
                }
                else {
                    return "Add effects relating to D in Daytime (you must have all row 5 upgrades to buy)"
                }
            },
            cost: new Decimal(10000),
            unlocked() {return hasUpgrade("D", 14) || hasAchievement("Ach", 74)},
            canAfford() {return hasUpgrade("D", 51) && hasUpgrade("D", 52) && hasUpgrade("D", 53) && hasUpgrade("D", 54) && hasUpgrade("D", 55) && hasUpgrade("D", 56) || hasAchievement("Ach", 74)},
        },



        21: {
            title: "Definite convenience",
            description: "Keep C challenges 11 to 15 (dont worry they are counted as completed when buying this upgrade)",
            cost: new Decimal(1),
            unlocked() {return true},
            onPurchase() {
                if (player.C.challenges[11] == 0) {
                    player.C.challenges[11] = 1
                }
                if (player.C.challenges[12] == 0) {
                    player.C.challenges[12] = 1
                }
                if (player.C.challenges[13] == 0) {
                    player.C.challenges[13] = 1
                }
                if (player.C.challenges[14] == 0) {
                    player.C.challenges[14] = 1
                }
                if (player.C.challenges[15] == 0) {
                    player.C.challenges[15] = 1
                }
            }
        },
        22: {
            title() {
                if (player.D.mode == "Dawn") {
                    return "Spectacular Sunrise"
                }
                else if (player.D.mode == "Dusk") {
                    return "Magnificant Moonrise"
                }
                else {
                    return "Diverse Upgrade"
                }
            },
            description() {
                if (player.D.mode == "Dawn") {
                    return "Boost C by how fast you take to reset"
                }
                else if (player.D.mode == "Dusk") {
                    return "Divide C requirement the longer you take"
                }
                else {
                    return "Multiply C gain and divide C requirement by 10"
                }
            },
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("D",21) || hasAchievement("Ach", 74)},
            effect() {
                if (player.D.mode == "Dawn") {
                    return new Decimal(5).div(new Decimal(player.C.resetTime).add(1).log(100).add(1)).add(1)
                }
                else if (player.D.mode == "Dusk") {
                    return new Decimal(player.C.resetTime).add(1).log(2).add(1)
                }
                else {
                    return new Decimal(10)
                }
            },
            effectCap() {
                if (player.D.mode == "Dawn") {
                    return new Decimal(100)
                }
                else if (player.D.mode == "Dusk") {
                    return new Decimal(1e6)
                }
                else {
                    return new Decimal(false)
                }
            },
            effectDisplay() {
                if (player.D.mode == "Dawn") {
                    if (this.effect().gte(this.effectCap())) {
                        return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                    }
                    else {
                        return format(upgradeEffect(this.layer, this.id))+"x"
                    }
                }
                else if (player.D.mode == "Dusk") {
                    if (this.effect().gte(this.effectCap())) {
                        return "/"+format(upgradeEffect(this.layer, this.id))+" (CAPPED)"
                    }
                    else {
                        return "/"+format(upgradeEffect(this.layer, this.id))
                    }
                }
                else {
                    return new Decimal(10)
                }
            },
        },
        23: {
            title: "Too much LP",
            description: "1e5x A and B",
            cost: new Decimal(2),
            unlocked() {return hasUpgrade("D", 22) || hasAchievement("Ach", 74)},
        },
        24: {
            title: "Too little C",
            description: "Generate 25% of your C",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade("D", 23) || hasAchievement("Ach", 74)},
        },
        25: {
            title: "2D",
            description: "1.2x D",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade("D", 24) || hasAchievement("Ach", 74)},
        },
        26: {
            title: "3D",
            description: "1.3x D",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade("D", 25) || hasAchievement("Ach", 74)},
        },

       


        31: {
            title: "&D",
            description: "Add effects relating to & in Daytime",
            cost: new Decimal(100),
            unlocked() {return hasUpgrade("D", 12) || hasAchievement("Ach", 74)},
        },
        32: {
            title: "Team support",
            description: "Team carry (C34) no longer grows multiplicatively and instead grows logarithmically but the cap is increased.",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade("D", 12) || hasAchievement("Ach", 74)},
        },
        33: {
            title: "Quite Complex",
            description: "2x D",
            cost: new Decimal(15),
            unlocked() {return hasUpgrade("D", 32) || hasAchievement("Ach", 74)},
        },
        34: {
            title() {
                if (player.D.mode == "Dawn") {
                    return "Awesome upgrade"
                }
                else if (player.D.mode == "Dusk") {
                    return "Beautiful upgrade"
                }
                else {
                    return "Charismatic upgrade"
                }
            },
            description() {
                if (player.D.mode == "Dawn") {
                    return "25x A"
                }
                else if (player.D.mode == "Dusk") {
                    return "12.5x B"
                }
                else {
                    return "You got this! 5x C"
                }
            },
            cost: new Decimal(20),
            unlocked() {return hasUpgrade("D",33) || hasAchievement("Ach", 74)},
        },
        35: {
            title: "Definitely the most complex thing you've ever seen",
            description: "5x D ",
            cost: new Decimal(25),
            unlocked() {return hasUpgrade("D", 34) || hasAchievement("Ach", 74)},
        },
        36: {
            title: "Ccontinent",
            description: "25x C ",
            cost: new Decimal(40),
            unlocked() {return hasUpgrade("D", 35) || hasAchievement("Ach", 74)},
        },
        41: {
            title: "Dill pickle",
            description: "1e3x LP",
            cost() {
                let c = new Decimal(500)

                if (hasAchievement("Ach", 65)) c = c.div(5)
                return c
            },
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
        },
        42: {
            title: "Dill pickle",
            description: "1e3x LP",
            cost() {
                let c = new Decimal(500)

                if (hasAchievement("Ach", 65)) c = c.div(5)
                return c
            },
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
        },
        43: {
            title: "Dill pickle",
            description: "1e3x LP",
            cost() {
                let c = new Decimal(500)

                if (hasAchievement("Ach", 65)) c = c.div(5)
                return c
            },
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
        },
        44: {
            title: "Dill pickle",
            description: "1e3x LP",
            cost() {
                let c = new Decimal(500)

                if (hasAchievement("Ach", 65)) c = c.div(5)
                return c
            },
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
        },
        45: {
            title: "Dill pickle",
            description: "1e3x LP",
            cost() {
                let c = new Decimal(500)

                if (hasAchievement("Ach", 65)) c = c.div(5)
                return c
            },
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
        },
        46: {
            title: "Dill pickle",
            description: "1e3x LP",
            cost() {
                let c = new Decimal(500)

                if (hasAchievement("Ach", 65)) c = c.div(5)
                return c
            },
            unlocked() {return hasUpgrade("D", 13) || hasAchievement("Ach", 74)},
        },
        51: {
            title: "Im really running out of ideas",
            description: "100x A",
            cost: new Decimal(500),
            unlocked() {return hasUpgrade("D", 14) || hasAchievement("Ach", 74)},
        },
        52: {
            title: "Haven't done this in a while",
            description: "Improve the & formula",
            cost: new Decimal(500),
            unlocked() {return hasUpgrade("D", 51) || hasAchievement("Ach", 74)},
        },
        53: {
            title: "Inflation",
            description: "100x B",
            cost: new Decimal(501),
            unlocked() {return hasUpgrade("D", 52) || hasAchievement("Ach", 74)},
        },
        54: {
            title: "Shrinkflation",
            description: "1.1x C",
            cost: new Decimal(502),
            unlocked() {return hasUpgrade("D", 53) || hasAchievement("Ach", 74)},
        },
        55: {
            title: "Compensationflation",
            description: "100x C",
            cost: new Decimal(503),
            unlocked() {return hasUpgrade("D", 54) || hasAchievement("Ach", 74)},
        },
        56: {
            title: "Compensationflationinflammationnationdetermination",
            description: "10x D",
            cost: new Decimal(1000),
            unlocked() {return hasUpgrade("D", 55) || hasAchievement("Ach", 74)},
        },
        61: {
            title: "Cyclical Swiftness",
            description() {return "Each Cycle makes cycle time 1% faster for the first "+format(this.cap())+" cycles"},
            cost: new Decimal(10),
            effect() {
                let eff = 1.01 ** player.D.cycle.toNumber()
                if (eff >= this.effectCap()) {
                    eff = this.effectCap()
                    return eff
                }
                else {
                    return eff
                }
            },
            cap() {
                let c = 75

                if (hasMilestone("E", 1)) c = c * Math.min(player.E.highestescompletion.add(1).log(15).add(1), 1e100)

                return c
            },
            effectCap() {
                return 1.01 ** this.cap()
            },
            effectDisplay() {
                if (this.effect() >= (this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },

            currencyLayer: "D",
            currencyInternalName: "cycle",
            currencyDisplayName() {return "Cycles"},
            unlocked() {return player.I.feature.d}
        },
        62: {
            title: "Cyclical Bargaining",
            description() {return "Each Cycle makes Day Cycle Accelerator 10% cheaper for the first "+format(this.cap())+" cycles"},
            cost: new Decimal(10),
            effect() {
                let eff = 1.1 ** player.D.cycle.toNumber()
                if (eff >= this.effectCap()) {
                    eff = this.effectCap()
                    return eff
                }
                else {
                    return eff
                }
            },
            cap() {
                let c = 15

                if (hasMilestone("E", 1)) c = c * Math.min(player.E.highestescompletion.add(1).log(15).add(1), 1e100)

                return c
            },
            effectCap() {
                return 1.1 ** this.cap()
            },
            effectDisplay() {
                if (this.effect() >= (this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },

            currencyLayer: "D",
            currencyInternalName: "cycle",
            currencyDisplayName() {return "Cycles"},
            unlocked() {return player.I.feature.d}
        },
        63: {
            title: "Cyclical Acceleration",
            description() {return "Each Cycle makes Day Accelerators 1% cheaper for the first "+format(this.cap())+" cycles"},
            cost: new Decimal(15),
            effect() {
                let eff = 1.01 ** player.D.cycle.toNumber()
                if (eff >= this.effectCap()) {
                    eff = this.effectCap()
                    return eff
                }
                else {
                    return eff
                }
            },
            cap() {
                let c = 100

                if (hasMilestone("E", 1)) c = c * Math.min(player.E.highestescompletion.add(1).log(15).add(1), 1e100)

                return c
            },
            effectCap() {
                return 1.01 ** this.cap()
            },
            effectDisplay() {
                if (this.effect() >= (this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },

            currencyLayer: "D",
            currencyInternalName: "cycle",
            currencyDisplayName() {return "Cycles"},
            unlocked() {return player.I.feature.d}
        },
        64: {
            title: "Jack of all Accelerators",
            description() {return "Total Day Accelerator makes Cycle Time, Day Cycle Accelerator cost, and Day Accelerator cost +0.01x (capped at "+format(this.cap())+" Total Day Accels)"},
            cost: new Decimal(30),
            effect() {
                let eff = player.D.totalaccel.times(0.01).add(1)
                if (eff.gte(this.effectCap())) {
                    return this.effectCap()
                }
                else {
                    return eff
                }
            },
            cap() {
                let c = new Decimal(500)

                if (hasMilestone("E", 1)) c = c.times(player.E.highestescompletion.add(1).log(15).add(1).min(1e100))

                return c
            },
            effectCap() {
                return new Decimal(this.cap()).times(0.01).add(1)
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },

            currencyLayer: "D",
            currencyInternalName: "cycle",
            currencyDisplayName() {return "Cycles"},
            unlocked() {return player.I.feature.d}
        },
        65: {
            title: "Acceleration Prime",
            description() {return "Day Accelerator cost is reduced with cycle"},
            cost: new Decimal(1500),
            effect() {
                let eff = new Decimal(10).pow(player.D.cycle.add(1).log(3))
                if (eff.gte(this.effectCap())) {
                    eff = this.effectCap()
                    return eff
                }
                else {
                    return eff
                }
            },
            effectCap() {
                return new Decimal("1e100")
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },

            currencyLayer: "D",
            currencyInternalName: "cycle",
            currencyDisplayName() {return "Cycles"},
            unlocked() {return player.I.feature.d}
        },
        66: {
            title: "Complex upgrade",
            description: "4x Cycles",
            cost: new Decimal(10000),

            currencyLayer: "D",
            currencyInternalName: "cycle",
            currencyDisplayName() {return "Cycles"},
            unlocked() {return player.I.feature.d}
        },
        9991: {
            title() {
                if (player.D.mode == "Dawn") {
                    return "Dawnfinity"
                }
                else if (player.D.mode == "Dusk") {
                    return "Duskternity"
                }
                else {
                    return "Uhh... idk?"
                }
            },
            description() {
                if (player.D.mode == "Dawn") {
                    return "Game speed -> 1 but LP gain -> 0"
                }
                else if (player.D.mode == "Dusk") {
                    return "LP gain ^25"
                }
                else {
                    return "Nothing, Switch to Dawn or Dusk for an effect!"
                }
            },
            cost: new Decimal(1e36),
            unlocked() {return inChallenge("I", 15)},
        },


    },
    
    clickables: {
        11: {
            title: "Time",
            canClick() {return true},
            onClick() {
                if (player.offTime && player.D.mode != "Dusk") {
                    player.D.nuhuh = true
                }
                else {
                    if (player.D.mode == "Day") {
                        player.D.mode = "Dusk"
                    }
                    else {
                        player.D.mode = !(player.D.mode == "Dawn") ? "Dawn" : "Dusk"
                    }
                }
            },
            display() {
                return "<h3>"+player.D.mode+"<h3>"
            },
            onHold() {
                if (player.offTime && player.D.mode != "Dusk") {
                    player.D.nuhuh = true
                }
                else {
                    player.D.mode = "Day"
                }
            },
            unlocked() {
                return hasUpgrade("D", 11)
            }
            
        },
        12: {
            title: "Auto?",
            canClick() {return true},
            onClick() {
                player.D.auto = !player.D.auto
            },
            display() {
                let x
                if (player.D.auto) {
                    x = "Enabled"
                }
                else {
                    x = "Disabled"
                }
                return "<h3>"+x+"<h3>"
            },
            unlocked() {
                return hasUpgrade("$", 14)
            }
            
        },
        21: {
            title: "Purchase Day Accelerator",
            canClick() {return player.D.points.gte(this.cost())},
            onClick() {
                if (player.D.points.gte(this.cost())) {
                    player.D.points = player.D.points.sub(this.cost())
                    player.D.accel = player.D.accel.add(1)
                    player.D.totalaccel = player.D.totalaccel.add(1)
                }
            },
            cost() {
                let c = new Decimal(1e90)

                if (hasUpgrade("D",63)) c = c.div(upgradeEffect("D", 63))
                if (hasUpgrade("D",64)) c = c.div(upgradeEffect("D", 64))
                if (hasUpgrade("D",65)) c = c.div(upgradeEffect("D", 65))
                return c.times(new Decimal(1.1).pow(player.D.totalaccel))
            },
            display() {
                return format(player.D.points)+"/"+format(this.cost())
            },
            unlocked() {
                return player.I.feature.d
            },
            style() {
                return {
                    width: CSS.px(200)
                }
            }
            
        },
    },
    buyables: {
        11: {
            title: "Day Cycle Accelerator",
            description: "35% less cycle time<br>",
            purchaseLimit() {
                let limit = new Decimal(250)

                return limit.floor()
            },
            unlocked() {return player.I.feature.d},
            cost(x) {
                let c = x.div(5).floor().add(1).pow(x.sub(18).max(1).div(5).add(1))

                if (hasUpgrade("D", 62)) c = c.div(upgradeEffect("D", 62))
                if (hasUpgrade("D", 64)) c = c.div(upgradeEffect("D", 64))

                return c
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " DA" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"%" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " DA" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"%"
                }
            },
            canAfford() {
                return player[this.layer].accel.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].accel = player[this.layer].accel.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = 1.35 ** x
                return eff
            },
        },
    },
    cycletime() {
        let c = 86400

        c = c / buyableEffect("D", 11)
        c = c / 1.15 ** Math.min(player.D.cycle.toNumber(), 30)
        if (hasUpgrade("D", 61)) c = c / upgradeEffect("D", 61)
        if (hasUpgrade("D", 64)) c = c / upgradeEffect("D", 64)













        player.D.cycletime = c
    },
    infoboxes: {
        info: {
            title: "Dawn & Dusk",
            body: "Dawn & Dusk is a feature where you can effect stats based on if your mode is dawn or dusk. <br>Dawn effects stats when you're online/active and Dusk effects stats when offline.<br> You can hold the button to set it to 'Day' which provides no effects (hold and move off the button to set it)",
        },
    },
    /*challenges: {
        11: {
            name: "Chopped Point Count",
            challengeDescription() { 
                let x = "LP is divided by /"+this.inChallengeEffect()+" and more upgrades"
                return x
            },
            goalDescription() {
                return "Get 1e6 B"
            },
            canComplete(){
                return player.B.points.gte(1e6)
            },
            unlocked() { 
                return (true) 
            },
            rewardEffect() {
                return new Decimal(1.1).pow(new Decimal(challengeCompletions(this.layer, this.id))).add(1).floor()
            },
            inChallengeEffect() {
                return new Decimal(4).pow(new Decimal(challengeCompletions(this.layer, this.id)).add(1))
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Boost points by "+this.rewardEffect()+"x"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        12: {
            name: "Cut A Generation",
            challengeDescription() { 
                let x = "A is divided by /"+this.inChallengeEffect()
                return x
            },
            goalDescription() {
                return "Get 1e6 B"
            },
            canComplete(){
                return player.B.points.gte(1e6)
            },
            unlocked() { 
                return (hasChallenge("C", 11)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(16).pow(new Decimal(challengeCompletions(this.layer, this.id)).add(1))
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Boost A by "+this.rewardEffect()+"x"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        13: {
            name: "Catastrophic Challenge",
            challengeDescription() { 
                let x = "LP, A & B is divided by /1024 <br> Autoupgrading is disabled in this challenge"
                return x
            },
            goalDescription() {
                return "Get 1e9 B"
            },
            canComplete(){
                return player.B.points.gte(1e9)
            },
            unlocked() { 
                return (hasChallenge("C", 12)) 
            },
            rewardEffect() {
                return new Decimal(16)
            },
            inChallengeEffect() {
                return new Decimal(1024).pow(new Decimal(challengeCompletions("C", 13)).add(1))
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Boost points by "+this.rewardEffect()+"x"
                return x
            },
            onEnter() {
                player.A.upgrades = []
                player.B.upgrades = []
            }
        },
        14: {
            name: "Creatorless Challenge",
            challengeDescription() { 
                let x = "Remember all that automation we gave you? Yeah well we're taking it away now. <br> You dont generate A or B and & no longer works"
                return x
            },
            goalDescription() {
                return "Get 1e10 B"
            },
            canComplete(){
                return player.B.points.gte(1e10)
            },
            unlocked() { 
                return (hasChallenge("C", 12)) 
            },
            inChallengeEffect() {
                return false
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "B passive generation cap is ^10 (woah), you generate 50% of your A reset and 35% of your B reset and the ampersand formula is even better "
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        15: {
            name: "Calamity",
            challengeDescription() { 
                let x = "LP, A and B are raised to the ^0.25 power"
                return x
            },
            goalDescription() {
                return "Get 1000 B"
            },
            canComplete(){
                return player.B.points.gte(1000)
            },
            unlocked() { 
                return (hasChallenge("C", 11) && hasChallenge("C", 12) && hasChallenge("C", 13) && hasChallenge("C", 14)) 
            },
            inChallengeEffect() {
                return false
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "LP is raised to the ^1.1 and a new layer"
                return x
            },
            onEnter() {
                player.A.upgrades = []
                player.B.upgrades = []
            }
        }
    },*/
    tabFormat: {
        "Main": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["upgrades",[1]],
                ["upgrades", () => {if (player.D.total.gte(1) || hasAchievement("Ach", 74)) {return [2,3,4,5, 999]} else {return []}}],
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Daytime": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickable", [11]],
                ["clickable", [12]],
                "blank",
                ["display-text", function() {
                    let t = "<h2>Current effects:</h2><br>"

                    if (player.I.feature.d) {
                        t += "(boosted by cycles)<br><br>"
                    }
                    let mode = player.D.mode
                    function text(txt) {
                        t += txt
                        t += "<br>"
                    }

                    if (mode == "Dawn") {
                        text("LP is boosted by "+format(new Decimal(2).times(player.D.cycle.add(1)))+"x")
                        text("Point gen is disabled offline<br>")
                        if (hasUpgrade("D", 12)) {
                            text("Boost A based on reset time<br> Currently: "+format(new Decimal(player.A.resetTime).pow(new Decimal(0.01).times(player.D.cycle.add(1).min(1500))).min(1.79e308))+"x")
                            text("Lose A the longer your offline<br>")
                        }
                        if (hasUpgrade("D", 31)) {
                            text("& boosts points while online<br> Currently: "+format(player["&"].points.add(1).times(player.D.cycle.add(1)).log(100).add(1))+"x")
                            text("& divides points while offline<br> Currently: /"+format(player["&"].points.add(1).log(2).add(1))+"<br>")
                        }
                        if (hasUpgrade("D", 13)) {
                            text("Boost B based on points<br> Currently: "+format(player.points.times(player.D.cycle.add(1)).add(1).log(100000).add(1))+"x")
                            text("B divides points by offtime*(B^0.5) when offline<br>")
                        }
                        if (hasUpgrade("D", 14)) {
                            text("C layer effect is "+format(new Decimal(2).times(player.D.cycle.add(1)))+"x when online")
                            text("C is square rooted when offline<br>")
                        }
                        if (hasUpgrade("D", 15)) {
                            text("Generate 50% of your D reset while online")
                            text("Divide everything else by D while offline<br>")
                        }
                    

                    }
                    else if (mode == "Dusk") {
                        text("LP is /10 when online")
                        text("LP is "+format(new Decimal(5).times(player.D.cycle.add(1)))+"x when offline<br>")
                        if (hasUpgrade("D", 12)) {
                            text("A is divided by 3")
                            text("You can passively generate A offline<br>")
                        }
                        if (hasUpgrade("D", 31)) {
                            text("& divides points while online<br> Currently: /"+format(player["&"].points.add(1).log(2).add(1)))
                            text("& boosts points while offline<br> Currently: "+format(player["&"].points.add(1).times(player.D.cycle.times(3).add(1)).log(100).add(1))+"x<br>")
                        }
                        if (hasUpgrade("D", 13)) {
                            text("B is divided by 7")
                            text("You can passively generate B offline<br>")
                        }
                        if (hasUpgrade("D", 14)) {
                            text("C is divided by 15")
                            text("C layer effect is "+format(new Decimal(3).times(player.D.cycle.add(1)))+"x when offline<br>")
                        }
                        if (hasUpgrade("D", 15)) {
                            text("D is square rooted when online")
                            text("Generate 75% of your D reset when offline<br>")
                        }
                        
                    }

                    return t
                }],
                "blank",
                ["infobox", "info"],
                "blank",
            ],
    
            unlocked() {return hasUpgrade("D", 11)}
        },
        "Day Cycle": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", function() { 
                    return 'You have <h2 style="color: lime; text-shadow: 0px 0px 10px lime; display: inline;">' + format(player.D.accel, 2) + '</h2> Day Accelerators<br>'
                }],
                ["display-text", function() { 
                    return 'You have <h2 style="color: lime; text-shadow: 0px 0px 10px lime; display: inline;">' + format(player.D.cycle, 2) + '</h2> Day Cycles<br><p style="font-size:10px">(which is making day cycle 15% faster for each cycle for the first 30)'
                }],
                ["display-text", function() { 
                    if (player.D.cycle.gte(30000)) {
                        return 'You are gaining /'+format(player.D.cycle.div(30000).pow(2))+" less cycles"
                    }
                }],
                "blank",
                ["clickable", 21],
                "blank",
                ["display-text", function() {return "Time until next cycle: "+(player.D.cycletime >= 0.05 ? formatTime(player.D.cycletime - (player.D.cycletime * player.D.cycleper)) : "Instant")}],
                "blank",
                ["buyables",11],
            ],
    
            unlocked() {return player.I.feature.d}
        },
        "Cyclical Upgrades": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", function() { 
                    return 'You have <h2 style="color: lime; text-shadow: 0px 0px 10px lime; display: inline;">' + format(player.D.accel, 2) + '</h2> Day Accelerators<br>'
                }],
                ["display-text", function() { 
                    return 'You have <h2 style="color: lime; text-shadow: 0px 0px 10px lime; display: inline;">' + format(player.D.cycle, 2) + '</h2> Day Cycles<br><p style="font-size:10px">(which is making day cycle 15% faster for each cycle for the first 30)'
                }],
                ["display-text", function() { 
                    if (player.D.cycle.gte(30000)) {
                        return 'You are gaining /'+format(player.D.cycle.div(30000).pow(2))+" less cycles"
                    }
                }],
                "blank",
                ["clickable", 21],
                "blank",
                ["display-text", function() {return "Time until next cycle: "+(player.D.cycletime >= 0.05 ? formatTime(player.D.cycletime - (player.D.cycletime * player.D.cycleper)) : "Instant")}],
                "blank",
                ["upgrades",[6]],
            ],
    
            unlocked() {return player.I.feature.d}
        },
    },

})
