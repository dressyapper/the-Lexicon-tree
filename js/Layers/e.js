addLayer("E", {
    name: "E", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "E", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        energy: new Decimal(0),
        input: new Decimal(1),
        energizer: {
            lp: new Decimal(0),
            a: new Decimal(0),
            b: new Decimal(0),
            c: new Decimal(0),
            d: new Decimal(0),
        },
        autoenwhenperp: false,
        autoenwhenreset: false,
        highestescompletion: new Decimal(0),
    }},
    autoUpgrade() {
        return hasUpgrade("&", 15) && !inChallenge("G", 21)
    },
    update(diff) {
        if (player.E.input instanceof Decimal && player.E.input.eq(0)) {
            if (player.E.input != "max" || player.E.input != "auto") {

            }
            player.E.input = new Decimal(1)
        }

        for (i in player.E.energizer) {
            if (player.E.energizer[i].gt(tmp.E.energizerCaps[i])) {
                player.E.energizer[i] = tmp.E.energizerCaps[i]
            }
        }
    },
    autoPrestige() {
        return hasUpgrade("&", 91)
    },
    color: "rgb(0, 255, 255)",
    requires() {
        let req = new Decimal(30000)
        return req
    }, // Can be a function that takes requirement increases into account
    resource: "E", // Name of prestige currency
    baseResource() {
        if (inChallenge("G", 21)) {
            return "Lexiconal Points"
        }
        return "D"}, // Name of resource prestige is based on
    baseAmount() {
        if (inChallenge("G", 21)) {
            return player.points
        }
        return player.D.points}, // Get the current amount of baseResource
    type: "custom", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    directMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainMult() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    getResetGain() {
        let req = player.E.points.add(1)
        if (req.gte(1000)) {
            req = new Decimal(1000).add(player.E.points.sub(1000).add(1).log(1.1))
        }

        if (hasUpgrade("E", 31)) {
            req = req.times(upgradeEffect("E", 31))
        }

        if (hasAchievement("Ach", 61)) {
            req = req.times(new Decimal(challengeCompletions("E", 11)).add(1))
        }

        if (hasUpgrade("F", 34)) {
            if (player.E.points.lte(tmp.F.getNextAt)) {
                req = req.times(100)
            }
        }
        if (hasUpgrade("F", 46)) {
            req = req.times(upgradeEffect("F", 46))
        }
        if (hasUpgrade("F", 52)) req = req.times(10)
        if (hasUpgrade("F", 64)) {
            req = req.times(buyableEffect("F",11).times(10))
        }
        else {
            req = req.times(buyableEffect("F",11))
        }

        req = req.times(player.G.generators.e.effect(player.G.generators.e.level).max(1))
        req = req.pow(buyableEffect("H", 12))
        if (hasUpgrade("I", 11)) req = req.times(10)
        if (hasUpgrade("I", 13)) req = req.times(upgradeEffect("I", 13))
        if (hasUpgrade("I", 23)) req = req.times(1e15)
        if (hasUpgrade("I", 121)) req = req.times(upgradeEffect("I", 121))
        if (player.I.feature.a) req = req.times(tmp.A.atomeff)

        if (req.gte(1.79e308)) {req = new Decimal(1.79e308)}

        return req
    },
    getNextAt() {
        let req = tmp.E.requires.times(new Decimal(2).pow(player.E.points))

        return req
    },
    canReset() {
        try {
            if (inChallenge("G", 21)) {
                return player.points.gte(tmp.E.nextAt)
            }
            return player.D.points.gte(tmp.E.nextAt)
        }
        catch {
            return false
        }
    },
    prestigeButtonText() {
        try {
            return `${tmp.E.resetDescription !== undefined ? tmp.E.resetDescription : "Reset for "}+<b>${formatWhole(tmp.E.resetGain)}</b> ${tmp.E.resource}<br><br>${player.E.points.lt(30) ? (tmp.E.baseAmount.gte(tmp.E.nextAt) && (tmp.E.canBuyMax !== undefined) && tmp.E.canBuyMax ? "Next:" : "Req:") : ""} ${formatWhole(tmp.E.baseAmount)} / ${(tmp[layer].roundUpCost ? formatWhole(tmp.E.nextAtDisp) : format(tmp.E.nextAtDisp))} ${tmp.E.baseResource}		
		`
        }
        catch {
            return "Please wait..."
        }
    },
    passiveGeneration() {
        let pg = new Decimal(0)

        
        if (hasUpgrade("I", 22) && player.points.gte(1e100) && player.I.total.gte(1) && !player.inChallenge) pg = pg.add(0.1)



        if ((player.E.reachInf || player.E.points.gte(1.79e308)) && !player.breakinf) pg = new Decimal(0)
        if (inChallenge("G", 13)) return new Decimal(0)
        
        return pg
    
    },
    generate() {
        let cap = new Decimal(10)
        if (tmp.E.resetGain instanceof Decimal && !player.paused && !layerF.isTrading("CreationPlaza") && !inChallenge("G", 21)) {
            let pg
            if (player.F.currentTrading.includes("EnergyCo")) {
                pg = player.E.points.add(1).log(2).div(10).min(100)
            }
            else {
                pg = player.E.points.add(1).log(10).div(100).min(10)
            }


            if (player.F.currentTrading.includes("EnergyCo")) {
                cap = cap.times(10)
            }
            if (hasUpgrade("F", 64)) {
                cap = cap.add(getBuyableAmount("F",11).times(12.5))
            }
            else {
                cap = cap.add(getBuyableAmount("F",11).times(1.25))
            }
        

            if (hasUpgrade("E", 21) && (player.E.points.lt(1.79e308) && !player.breakinf)) {
                addPoints("E", tmp.E.resetGain.times(pg).times(player.gameSpeed).add(1))
            } 



        }
        return cap
    },
    
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    effect() {
        //something is getting E to 1.79e308 when refreshing fix it
        let effect = player.E.total.add(1).pow(0.9).min(1e300)


        return effect
    },
    effectDescription() {
        return "but your total is boosting LP by "+format(this.effect())+"x "+(this.effect().gte(1e300) ? "(CAPPED)" : "")
    },
    energizerCaps() {
        obj = {
            lp: new Decimal(250),
            a: new Decimal(100),
            b: new Decimal(25),
            c: new Decimal(10),
            d: new Decimal(5)
        }

        if (hasUpgrade("E", 12)) obj.lp = obj.lp.pow(2)
        if (hasUpgrade("E", 13)) obj.a = obj.a.pow(2)
        if (hasUpgrade("E", 14)) obj.b = obj.b.pow(2)
        if (hasUpgrade("E", 15)) obj.c = obj.c.pow(2)
        if (hasUpgrade("E", 16)) obj.d = obj.d.pow(2)

        if (hasUpgrade("E", 32)) obj.lp = obj.lp.add(upgradeEffect("A", 32))
        if (hasUpgrade("E", 32)) obj.a = obj.a.add(upgradeEffect("A", 32))
        if (hasUpgrade("E", 32)) obj.b = obj.b.add(upgradeEffect("A", 32))
        if (hasUpgrade("E", 32)) obj.c = obj.c.add(upgradeEffect("A", 32))
        if (hasUpgrade("E", 32)) obj.d= obj.d.add(upgradeEffect("A", 32))


        obj.lp = obj.lp.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.e).add(1) : 1))
        obj.a = obj.a.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.e).add(1) : 1))
        obj.b = obj.b.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.e).add(1) : 1))
        obj.c = obj.c.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.e).add(1) : 1))
        obj.d = obj.d.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.e).add(1) : 1))
            
            

        if (layerF.isTrading("BarginTeam")) obj.b = obj.b.times(1.2)


        for (i in obj) {
            obj[i] = obj[i].floor()
        }
        return obj
    },
    autochallenge() {
        if (hasUpgrade("$", 23) && (hasUpgrade("E",11) || (player.F.total.gte(1) && hasAchievement("Ach", 72)))) {
            if (player.points.gte(new Decimal(10).pow(new Decimal(challengeCompletions("E",11)).add(1).times(3)).times(tmp.E.challenges[11].inChallengeEffect))) {
                tmp.E.challenges[11].onComplete()
                player.E.challenges[11] = player.E.challenges[11] + 1
            }
        }
    },
    branches: ["D"],
    row: 4, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "e", description: "e: Reset for E", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){
        if (player.D.points.gte(50000) && hasUpgrade("D", 15)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    }, 
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = ["input", "energizer", "autoenwhenperp", "autoenwhenreset"]

        if (player.E.autoenwhenreset) {
            player.E.input = "auto"
        }

        layerDataReset(this.layer, keep)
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
    upgrades: {
        11: {
            title: "Energy",
            description: "Unlock Energizer & Charging",
            cost: new Decimal(0),
            unlocked() {return (hasAchievement("Ach", 51) && player.E.points.gte(1)) || hasUpgrade("E", 11)},
        },
        12: {
            title: "Extension Installer LP",
            description: "Square LP cap (square the cap for the LP energizer)",
            cost: new Decimal(20),
            unlocked() {return hasUpgrade("E", 11)},
        },
        13: {
            title: "Extension Installer A",
            description: "Square A cap",
            cost: new Decimal(30),
            unlocked() {return hasUpgrade("E", 11)},
        },
        14: {
            title: "Extension Installer B",
            description: "Square B cap",
            cost: new Decimal(40),
            unlocked() {return hasUpgrade("E", 11)},
        },
        15: {
            title: "Extension Installer C",
            description: "Square C cap",
            cost: new Decimal(50),
            unlocked() {return hasUpgrade("E", 11)},
        },
        16: {
            title: "Extension Installer D",
            description: "Square D cap",
            cost: new Decimal(60),
            unlocked() {return hasUpgrade("E", 11)},
        },
        21: {
            title: "Perpetual Energy",
            description() {
                return "Passively generate energy at a rate based on energy (capped at "+tmp.E.generate.times(100)+"%)"
            },
            cost: new Decimal(1),
            unlocked() {return (hasUpgrade("E", 12) && hasUpgrade("E", 13) && hasUpgrade("E", 14) && hasUpgrade("E", 15) && hasUpgrade("E", 16)) || (player.E.upgrades.length > 2 && hasAchievement("Ach", 72)) || hasUpgrade("I", 22)},
        },
        22: {
            title: "Energy powered automation",
            description: "Generate 150% of A reset, 75% of B reset & ^25 the cap (woahwoahwo (2.5 woahs)), 50% of C reset and +25% of D reset and improve the & formula",
            cost: new Decimal(50000),
            unlocked() {return hasUpgrade("E", 12) && hasUpgrade("E", 13) && hasUpgrade("E", 14) && hasUpgrade("E", 15) && hasUpgrade("E", 16) && hasUpgrade("E", 21)}
        },
        23: {
            title: "Lexicon Charger",
            description: "Boost LP by EC tier",
            cost: new Decimal(150000),
            effectCap() {
                let cap = new Decimal(250)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(challengeCompletions("E", 11)).add(1)
                

                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasUpgrade("E", 22)},
        },
        24: {
            title: "Electric Energizer",
            description: "All energizer buffs are boosted based on E",
            cost: new Decimal(300000),
            effectCap() {
                let cap = new Decimal(250)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(player.E.points).pow(0.2).add(1)
                

                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasUpgrade("E", 23)},
        },
        25: {
            title: "Quite alot for a static layer...",
            description: "Total E divides energy charge challenge effect",
            cost: new Decimal(1.5e6),
            unlocked() {return hasUpgrade("E", 24)},
        },
        26: {
            title: "Energy^0.5",
            description: "Boost LP based on energy",
            cost: new Decimal(7.77e6),
            effectCap() {
                let cap = new Decimal(1e6)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(player.E.points).pow(0.5).add(1)
                

                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasUpgrade("E", 25)},
        },

        31: {
            title: "Extra bonuses",
            description: "All allocated energy boosts E reset (You may want to boost LP if you didn't already)",
            cost: new Decimal(75),
            effectCap() {
                let cap = new Decimal(1000)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let en = player.E.energizer
                let eff = en.lp.add(en.a.add(en.b.add(en.c.add(en.d)))).add(1).log(2).add(1)
                

                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasAchievement("Ach", 54)},
        },
        32: {
            title: "Extra useless upgrade",
            description() {return "So remember that one upgrade that added to LP gain and was completely useless in A, yeah well its coming back. Boost ALL energizer caps by +"+format(upgradeEffect("A", 32))},
            cost: new Decimal(1.5e6),
            unlocked() {return upgradeEffect("A", 32).gte(25000) || hasUpgrade("E", 32)},
        },
        33: {
            title: "Empersand",
            description: "Boost & by alot",
            cost: new Decimal(3e6),
            unlocked() {return hasUpgrade("E", 32)},
        },
        34: {
            title: "Exponent",
            description: "^1.1 points and more upgrades in A and B",
            cost: new Decimal(1.5e7),
            unlocked() {return hasUpgrade("E", 33)},
        },
        35: {
            title: "Eternity",
            description: "^1.3 points",
            cost: new Decimal(2e7),
            unlocked() {return hasUpgrade("E", 34)},
        },
        36: {
            title: "Energy",
            description: "Use your energy to do something...",
            cost() {
                return new Decimal(0)
            },
            unlocked() {return player.E.upgrades.length >= 17},
        },
        
    },

    autoenergize() {
        if (hasUpgrade("$", 21) && player.E.input == "auto") {
            if ((hasUpgrade("E", 21) && player.E.autoenwhenperp) || !player.E.autoenwhenperp) {
                tmp.E.clickables[10].onClick()
                tmp.E.clickables[11].onClick()
                tmp.E.clickables[12].onClick()
                tmp.E.clickables[13].onClick()
                tmp.E.clickables[14].onClick()
            }
        }
    },
    
    clickables: {
        10001: {
            title: "Respec all",
            canClick() {return true},
            onClick() {
                if (confirm("Are you sure you want to reset? This will reset E")) {
                    player.E.points = player.E.points.add(player.E.energizer.lp)
                    player.E.points = player.E.points.add(player.E.energizer.a)
                    player.E.points = player.E.points.add(player.E.energizer.b)
                    player.E.points = player.E.points.add(player.E.energizer.c)
                    player.E.points = player.E.points.add(player.E.energizer.d)
                    player.E.energizer.lp = new Decimal(0)
                    player.E.energizer.a = new Decimal(0)
                    player.E.energizer.b = new Decimal(0)
                    player.E.energizer.c = new Decimal(0)
                    player.E.energizer.d = new Decimal(0)
                    doReset("E", true)
                }
            },
        },
        10002: {
            title: "Reset for Energy Galaxy",
            style() {
                return {
                    "width": "250px"
                }
            },
            display() {
                return "Reset all of E for an Energy Galaxy which boosts all of pre E by +10% compounding<br>"+format(player.E.points)+"/"+format(player.E.EGreq)
            },
            canClick() {return player.E.points.div(player.E.EGreq).gte(1)},
            onClick() {
                doReset("E", true)
                player.E.energizer = {
                    lp: new Decimal(0),
                    a: new Decimal(0),
                    b: new Decimal(0),
                    c: new Decimal(0),
                    d: new Decimal(0),
                }
                player.E.points = new Decimal(0)
                player.E.upgrades = []
                player.E.energygalaxy = player.E.energygalaxy.add(1)
            },
        },
        10003: {
            title() {
                if (player.E.input == "max") {
                    return "Amount: Max"
                }
                else if (player.E.input == "auto") {
                    return "Amount: Auto"
                }
                else {
                    return "Amount: "+player.E.input 
                }},
            canClick() {return true},
            onClick() {
                let e = player.E.input
                
                if (hasUpgrade("$", 21) && e == "max") {
                    player.E.input = "auto"
                }
                else if (e == "max" && !hasUpgrade("$", 21)) {
                    player.E.input = new Decimal(1)
                }
                else if (e == "auto") {
                    player.E.input = new Decimal(1)
                }
                else if (e.eq(1)) {
                    player.E.input = new Decimal(5)
                }
                else if (e.eq(5)) {
                    player.E.input = new Decimal(10)
                }
                else if (e.eq(10)) {
                    player.E.input = new Decimal(25)
                }
                else if (e.eq(25)) {
                    player.E.input = new Decimal(50)
                }
                else if (e.eq(50)) {
                    player.E.input = new Decimal(100)
                }
                else if (e.eq(100)) {
                    player.E.input = new Decimal(500)
                }
                else if (e.eq(500)) {
                    player.E.input = new Decimal(1000)
                }
                else if (e.eq(1000) && hasUpgrade("$", 21)) {
                    player.E.input = "max"
                }
                else {
                    player.E.input = new Decimal(1)
                }

                
            },
            onHold() {
                player.E.input = "max"
            },
            unlocked() {
                return hasUpgrade("$", 15)
            }
        },
        10: {
            title: "Energize LP",
            canClick() { return player.E.points.gte(1) && player.E.points.sub(player.E.input).gte(0) && ((player.E.energizer.lp.add(player.E.input).lte(tmp.E.energizerCaps.lp) || player.E.input == "max"))},
            onClick() {
                if (player.E.input == "max" || player.E.input == "auto") {
                    if (tmp.E.energizerCaps.lp.sub(player.E.energizer.lp).gt(player.E.points)) {
                        player.E.energizer.lp = player.E.energizer.lp.add(player.E.points.floor())
                        player.E.points = new Decimal(0)
                    }
                    else {
                        player.E.points = player.E.points.sub(tmp.E.energizerCaps.lp.sub(player.E.energizer.lp))
                        player.E.energizer.lp = player.E.energizer.lp.add(tmp.E.energizerCaps.lp.sub(player.E.energizer.lp))
                    }
                }
                else {
                    player.E.points = player.E.points.sub(player.E.input)
                    player.E.energizer.lp = player.E.energizer.lp.add(player.E.input)
                }
            },
            display() {
                return "You have "+player.E.energizer.lp+" energy in LP <b> which is giving a "+format(layerE.earnformula.lp(player.E.energizer.lp))+"x to LP"
            },
        },
        11: {
            title: "Energize A",
            canClick() {return player.E.points.gte(1) && player.E.points.sub(player.E.input).gte(0) && ((player.E.energizer.a.add(player.E.input).lte(tmp.E.energizerCaps.a) || player.E.input == "max"))},
            onClick() {
                if (player.E.input == "max" || player.E.input == "auto") {
                    if (tmp.E.energizerCaps.a.sub(player.E.energizer.a).gt(player.E.points)) {
                        player.E.energizer.a = player.E.energizer.a.add(player.E.points.floor())
                        player.E.points = new Decimal(0)
                    }
                    else {
                        player.E.points = player.E.points.sub(tmp.E.energizerCaps.a.sub(player.E.energizer.a))
                        player.E.energizer.a = player.E.energizer.a.add(tmp.E.energizerCaps.a.sub(player.E.energizer.a))
                    }
                }
                else {
                    player.E.points = player.E.points.sub(player.E.input)
                    player.E.energizer.a = player.E.energizer.a.add(player.E.input)
                }
            },
            display() {
                return "You have "+player.E.energizer.a+" energy in A <b> which is giving a "+format(layerE.earnformula.a(player.E.energizer.a))+"x to A"
            },
        },
        12: {
            title: "Energize B",
            canClick() {return player.E.points.gte(1) && player.E.points.sub(player.E.input).gte(0) && ((player.E.energizer.b.add(player.E.input).lte(tmp.E.energizerCaps.b) || player.E.input == "max"))},
            onClick() {
                if (player.E.input == "max" || player.E.input == "auto") {
                    if (tmp.E.energizerCaps.b.sub(player.E.energizer.b).gt(player.E.points)) {
                        player.E.energizer.b = player.E.energizer.b.add(player.E.points.floor())
                        player.E.points = new Decimal(0)
                    }
                    else {
                        player.E.points = player.E.points.sub(tmp.E.energizerCaps.b.sub(player.E.energizer.b))
                        player.E.energizer.b = player.E.energizer.b.add(tmp.E.energizerCaps.b.sub(player.E.energizer.b))
                    }
                }
                else {
                    player.E.points = player.E.points.sub(player.E.input)
                    player.E.energizer.b = player.E.energizer.b.add(player.E.input)
                }
            },
            display() {
                return "You have "+player.E.energizer.b+" energy in B <b> which is giving a "+format(layerE.earnformula.b(player.E.energizer.b))+"x to B"
            },
        },
        13: {
            title: "Energize C",
            canClick() {return player.E.points.gte(1) && player.E.points.sub(player.E.input).gte(0) && (player.E.energizer.c.add(player.E.input).lte(tmp.E.energizerCaps.c) || player.E.input == "max")},
            onClick() {
                if (player.E.input == "max" || player.E.input == "auto") {
                    if (tmp.E.energizerCaps.c.sub(player.E.energizer.c).gt(player.E.points)) {
                        player.E.energizer.c = player.E.energizer.c.add(player.E.points.floor())
                        player.E.points = new Decimal(0)
                    }
                    else {
                        player.E.points = player.E.points.sub(tmp.E.energizerCaps.c.sub(player.E.energizer.c))
                        player.E.energizer.c = player.E.energizer.c.add(tmp.E.energizerCaps.c.sub(player.E.energizer.c))
                    }
                }
                else {
                    player.E.points = player.E.points.sub(player.E.input)
                    player.E.energizer.c = player.E.energizer.c.add(player.E.input)
                }
            },
            display() {
                return "You have "+player.E.energizer.c+" energy in C <b> which is giving a "+format(layerE.earnformula.c(player.E.energizer.c))+"x to C"
            },
        },
        14: {
            title: "Energize D",
            canClick() {return player.E.points.gte(1) && player.E.points.sub(player.E.input).gte(0) && ((player.E.energizer.d.add(player.E.input).lte(tmp.E.energizerCaps.d) || player.E.input == "max"))},
            onClick() {
                if (player.E.input == "max" || player.E.input == "auto") {
                    if (tmp.E.energizerCaps.d.sub(player.E.energizer.d).gt(player.E.points)) {
                        player.E.energizer.d = player.E.energizer.d.add(player.E.points.floor())
                        player.E.points = new Decimal(0)
                    }
                    else {
                        player.E.points = player.E.points.sub(tmp.E.energizerCaps.d.sub(player.E.energizer.d))
                        player.E.energizer.d = player.E.energizer.d.add(tmp.E.energizerCaps.d.sub(player.E.energizer.d))
                    }
                }
                else {
                    player.E.points = player.E.points.sub(player.E.input)
                    player.E.energizer.d = player.E.energizer.d.add(player.E.input)
                }
            },
            display() {
                return "You have "+player.E.energizer.d+" energy in D <b> which is giving a "+format(layerE.earnformula.d(player.E.energizer.d))+"x to D"
            },
        },
        9991: {
            title: "Autoenergize only when Perpetual Energy is bought?",
            canClick() {return true},
            unlocked() {return hasUpgrade("$", 21)},
            onClick() {
                player.E.autoenwhenperp = !player.E.autoenwhenperp
            },
            display() {
                return player.E.autoenwhenperp ? "Enabled" : "Disabled"
            },
        },
        9992: {
            title: "Auto Energizer every reset?",
            canClick() {return true},
            unlocked() {return hasUpgrade("$", 21)},
            onClick() {
                player.E.autoenwhenreset = !player.E.autoenwhenreset
            },
            display() {
                return player.E.autoenwhenreset ? "Enabled" : "Disabled"
            },
        },
    },
    bars: {
        lp: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {try{return player.E.energizer[this.id]+"/"+tmp.E.energizerCaps[this.id]} catch{return "Please wait..."}},
            progress() { return player.E.energizer[this.id].div(tmp.E.energizerCaps[this.id]) },
            fillStyle() {
                return {"background": "grey"}
            }
        },
        a: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {try{return player.E.energizer[this.id]+"/"+tmp.E.energizerCaps[this.id]} catch{return "Please wait..."}},
            progress() { return player.E.energizer[this.id].div(tmp.E.energizerCaps[this.id]) },
            fillStyle() {
                return {"background": tmp.A.color}
            }
        },
        b: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {try{return player.E.energizer[this.id]+"/"+tmp.E.energizerCaps[this.id]} catch{return "Please wait..."}},
            progress() { return player.E.energizer[this.id].div(tmp.E.energizerCaps[this.id]) },
            fillStyle() {
                return {"background": tmp.B.color}
            }
        },
        c: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {try{return player.E.energizer[this.id]+"/"+tmp.E.energizerCaps[this.id]} catch{return "Please wait..."}},
            progress() { return player.E.energizer[this.id].div(tmp.E.energizerCaps[this.id]) },
            fillStyle() {
                return {"background": tmp.C.color}
            }
        },
        d: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {try{return player.E.energizer[this.id]+"/"+tmp.E.energizerCaps[this.id]} catch{return "Please wait..."}},
            progress() { return player.E.energizer[this.id].div(tmp.E.energizerCaps[this.id]) },
            fillStyle() {
                return {"background": tmp.D.color}
            }
        },
    },
    challenges: {
        11: {
            name() {return "Energy Charge Tier "+challengeCompletions(this.layer, this.id)},
            challengeDescription() { 
                let x = "Charge your energy up using LP gain, LP is divided by /"+format(this.inChallengeEffect())+"<br> You can complete this as many times as you want."
                return x
            },
            goalDescription() {
                return "Get 1e"+new Decimal(challengeCompletions("E",11)).add(1).times(3)+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(10).pow(new Decimal(challengeCompletions("E",11)).add(1).times(3)))
            },
            unlocked() { 
                return hasUpgrade("E",11) || (player.F.total.gte(1) && hasAchievement("Ach", 72))
            },
            inChallengeEffect() {
                if (hasUpgrade("E", 25)) {
                    return new Decimal(2).pow(new Decimal(challengeCompletions(this.layer, this.id)).add(1)).div(player.E.total.pow(2)).add(1)
                }
                else {
                    return new Decimal(2).pow(new Decimal(challengeCompletions(this.layer, this.id)).add(1))
                }
            },
            currencyDisplayName: "points",
            completionLimit: Infinity,
            rewardDescription() {
                let x = "+"+new Decimal(challengeCompletions(this.layer, this.id)).add(1)+" E"
                return x
            },
            onEnter() {
                player.points = player.points
            },
            onComplete() {
                addPoints("E", new Decimal(challengeCompletions(this.layer, this.id)))
            },
            canEnter() {
                return !hasUpgrade("$", 66)
            }
        },
        12: {
            name() {return "Electric State"},
            challengeDescription() { 
                let x = "All layers multipliers below E are ^0.01 and you cant earn Atoms"
                return x
            },
            goalDescription() {
                return "Get "+format(player.E.highestescompletion)+" LP"
            },
            canComplete(){
                return player.points.gte(player.E.highestescompletion)
            },
            unlocked() { 
                return player.I.feature.e
            },
            inChallengeEffect() {
            },
            rewardEffect(x) {
                let c = x || player.E.highestescompletion
                let eff = c.add(1).log("1e5").div(10)


                return eff
            },
            currencyDisplayName: "points",
            completionLimit: Infinity,
            rewardDescription() {
                let x = "The base for Atoms buff is increased based on LP on completion. Currently: +"+format(this.rewardEffect())+(this.canComplete() && inChallenge("E", 12) ? " -> +"+format(this.rewardEffect(player.points)) : "")
                return x
            },
            onEnter() {
                player.points = player.points
            },
            onComplete() {
                if (player.points.gte(1e45)) {
                    player.E.highestescompletion = new Decimal(1e45)
                }
                else {
                    player.E.highestescompletion = player.points
                }
            },
        },
    },
    milestones: {
        1: {
            requirementDescription: "1e10 ES Completion",
            effectDescription() {return "Boost all I features (except atoms) below ES based on ES completion.<br>^"+format(player.E.highestescompletion.add(1).log(1e15).add(1))+" B power<br>"+format(player.E.highestescompletion.pow(0.1).max(1))+"x ) Sacrifice<br>"+format(player.E.highestescompletion.add(1).log(15).add(1).min(1e100))+"x (capped at 1e100)  Cycle and Day Accel based Cyclical upgrade cap"},
            unlocked() {return true},
            done() {return player.E.highestescompletion.gte(1e10)},
        },
        2: {
            requirementDescription: "1e14 ES Completion",
            effectDescription() {return "^1.25 LP when in ES"},
            unlocked() {return true},
            done() {return player.E.highestescompletion.gte(1e14)},
        },
        3: {
            requirementDescription: "1e18 ES Completion",
            effectDescription() {return "+200 % Cap<br>ES Completion divides C reqirement while in ES<br>Currently: /"+format(player.E.highestescompletion.add(1).log(10).pow(5))},
            unlocked() {return true},
            done() {return player.E.highestescompletion.gte(1e18)},
        },
        4: {
            requirementDescription: "1e20 ES Completion",
            effectDescription() {return "ES Atom boost boosts LP by ^1+x when in ES"},
            unlocked() {return true},
            done() {return player.E.highestescompletion.gte(1e20)},
        },
    },
    tabFormat: {
        "Main": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["upgrades", [1,2,3]],
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Energizer": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickables", [999]],
                ["clickable", [10003]],
                ["clickable", [10001]],
                "blank",
                ["clickable", [10]],
                ["bar", "lp"],
                "blank",
                ["clickable", [11]],
                ["bar", "a"],
                "blank",
                ["clickable", [12]],
                ["bar", "b"],
                "blank",
                ["clickable", [13]],
                ["bar", "c"],
                "blank",
                ["clickable", [14]],
                ["bar", "d"],
                "blank",
            ],
    
            unlocked() {return hasUpgrade("E", 11)}
        },
        "Charging": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["challenge", 11],
                "blank",
            ],

            unlocked() {return hasUpgrade("E", 11) || (player.F.total.gte(1) && hasAchievement("Ach", 72))}
        },
        "Electric State": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["challenge", 12],
                "blank",
                "milestones"
            ],

            unlocked() {return player.I.feature.e}
        },
    },
})

let layerE = {
    earnformula: {
        lp(x) {
            if (hasUpgrade("E", 24)) {
                return x.times(1000).add(1).pow(1.05).times(upgradeEffect("E", 24))
            }
            else {
                return x.times(1000).add(1).pow(1.05)
            }
        },
        a(x) {
            if (hasUpgrade("E", 24)) {
                return x.times(100).pow(0.9).add(1).times(upgradeEffect("E", 24))
            }
            else {
                return x.times(100).pow(0.9).add(1)
            }
        },
        b(x) {
            if (hasUpgrade("E", 24)) {
                return x.times(50).pow(0.7).add(1).times(upgradeEffect("E", 24))
            }
            else {
                return x.times(50).pow(0.7).add(1)
            }
        },
        c(x) {
            if (hasUpgrade("E", 24)) {
                return x.times(25).pow(0.5).add(1).times(upgradeEffect("E", 24))
            }
            else {
                return x.times(25).pow(0.5).add(1)
            }
        },
        d(x) {
            if (hasUpgrade("E", 24)) {
                return x.times(5).pow(0.3).add(1).times(upgradeEffect("E", 24))
            }
            else {
                return x.times(5).pow(0.3).add(1)
            }
        },
    },
}
