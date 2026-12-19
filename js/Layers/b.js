addLayer("B", {
    name: "B", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "B", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        shown: false,

        power: new Decimal(0),
        bpsoftcap: new Decimal(1),
        br: new Decimal(0),
        powergain: new Decimal(0)
    }},
    update(diff) {
        player.B.br = getBuyableAmount("B", 36)

        let softcap = new Decimal(1)
        if (player.B.power.gte(1e40)) softcap = player.B.power.div(1e40).pow(new Decimal(1).sub(new Decimal(1).div(player.B.power.log(10))))
        player.B.bpsoftcap = softcap


        let p = new Decimal(0)
        p = buyableEffect("B", 31).times(buyableEffect("B", 32)).times(buyableEffect("B", 33)).times(buyableEffect("B", 34)).times(buyableEffect("B", 35)).div(player.B.bpsoftcap)
        if (hasMilestone("E", 1)) p = p.pow(player.E.highestescompletion.add(1).log(1e15).add(1))
        player.B.powergain = p
        player.B.power = player.B.power.add(p.times(diff))
    },
    autoUpgrade() {
        return hasUpgrade("&", 12) && !(inChallenge("C", 14) || inChallenge("G", 15))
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
    color: "rgb(255, 106, 0)",
    milestonePopups: true,
    requires() {
        let req = new Decimal(1000)

        if (hasMilestone("B", 3)) req = req.div(2)
        if (hasUpgrade("C", 31)) req = req.div(100)
        if (inChallenge("I", 12)) req = new Decimal("1e1000")
        if (inChallenge("I", 15)) req = req.div(inChallengeEffect("I", 15))
        if (hasUpgrade("A", 9981)) req = req.div(upgradeEffect("A", 9981))
        if (inChallenge("I", 15) && inChallenge("G", 15)) req = new Decimal(1.5e5)
        
        return req
    }, // Can be a function that takes requirement increases into account
    resource: "B", // Name of prestige currency
    baseResource: "A", // Name of resource prestige is based on
    baseAmount() {return player.A.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent() {
        let exp = new Decimal(0.1)
        
        return exp
    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 
        let b = {11:new Decimal(0), 12:new Decimal(0)}
        let keep = ["shown"]

        if (hasUpgrade("&", 73)) {
            b[11] = getBuyableAmount("B", 11)
            b[12] = getBuyableAmount("B", 12)
        }
    

        layerDataReset(this.layer, keep)
        setBuyableAmount("B", 11, b[11])
        setBuyableAmount("B", 12, b[12])
    },
    tooltip() {
        let x =  format(player.B.points)+" B"
        if (player.I.feature.b) x += "<br>"+format(player.B.power)+" BP"

        return x
    },
    passiveGeneration() {
        function cangenerate() {
            let cangen = true

            if (player.B.points.gte(upgradeEffect("B", 24))) {
                cangen = false
            }
            if (inChallenge("C", 14)) cangen = false
            if (player.offTime) cangen = false
            if (hasUpgrade("D", 13) && player.D.mode == "Dusk") cangen = true
            if (inChallenge("G", 13)) cangen = false
            if (inChallenge("G", 15)) cangen = false

            if (player[this.layer].reachInf && !player.breakinf) cangen = false

            return cangen
        }
        let pg = new Decimal(0)

        if (hasUpgrade("B", 24)) pg = new Decimal(0.01)
        if (hasUpgrade("B", 34)) pg = new Decimal(0.1)
        if (hasUpgrade("C", 14)) pg = new Decimal(0.2)
        if (hasChallenge("C", 14)) pg = new Decimal(0.35)
        if (hasUpgrade("E", 22)) pg = new Decimal(0.75)
        if (hasUpgrade("F", 25)) pg = pg.add(upgradeEffect("F", 25))
        if (hasUpgrade("I", 14)) pg = pg.add(0.1)




        if (layerF.isTrading("B1GSH0TAUT0S") && tmp.B.resetGain instanceof Decimal && tmp.B.resetGain.gt(0)) {
            pg = new Decimal(1997).div(tmp.B.resetGain)
        }


        if (!cangenerate()) {
            pg = new Decimal(0)
        }

        return pg
    },
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let mult = new Decimal(1)
        if (hasUpgrade("B", 31)) mult = mult.times(buyableEffect("B", 12))
        if (hasAchievement("Ach", 24)) mult = mult.times(new Decimal(0.02).times(getBuyableAmount("B", 12)).add(1))
        if (hasMilestone("B", 6)) mult = mult.times(10)
        if (hasMilestone("B", 7)) mult = mult.times(25)
        if (hasMilestone("B", 8)) mult = mult.times(100)
        if (hasUpgrade("C", 12)) mult = mult.times(1.2)
        if (hasUpgrade("A", 46)) mult = mult.times(1.2)
        if (hasUpgrade("C", 22)) mult = mult.times(22)
        if (inChallenge("C", 13) || inChallenge("G", 15)) mult = mult.div(inChallengeEffect("C", 13))
        if (hasUpgrade("C", 33)) mult = mult.times(upgradeEffect("C", 33))
        if (hasAchievement("Ach", 44)) mult = mult.times(10)
        if (hasUpgrade("D", 23)) mult = mult.times(1e5)
        if (hasUpgrade("D", 34) && player.D.mode == "Dusk") mult = mult.times(12.5)
        if (hasUpgrade("D", 13) && player.D.mode == "Dawn") mult = mult.times(player.points.times(player.D.cycle.add(1)).add(1).log(100000).add(1))
        if (hasUpgrade("D", 13) && player.D.mode == "Dusk" && !player.offTime) mult = mult.div(7)
        if (hasUpgrade("D", 53)) mult = mult.times(100)
        if (hasUpgrade("D", 15) && player.D.mode == "Dawn" && player.offTime) mult = mult.div(player.D.points.add(1))
        if (player.E.energizer.b.gte(1)) mult = mult.times(layerE.earnformula.b(player.E.energizer.b))
        if (hasUpgrade("F", 35)) mult = mult.times(upgradeEffect("F", 35))
        if (hasUpgrade("F", 52)) mult = mult.times(10)
        if (inChallenge("G", 14)) {mult = mult.div(4)}
        else {mult = mult.times(player.G.generators.b.effect(player.G.generators.b.level).max(1))}
        if (inChallenge("G", 21)) mult = new Decimal(1)
        if (inChallenge("G", 21) && player.E.energizer.b.gte(1)) mult = mult.times(layerE.earnformula.b(player.E.energizer.b))
        if (hasUpgrade("H", 13)) mult = mult.pow(1.08)
        mult = mult.pow(buyableEffect("H", 12))
        if (hasUpgrade("I", 11)) mult = mult.times(10)
        if (hasUpgrade("I", 13)) mult = mult.times(upgradeEffect("I", 13))
        if (hasUpgrade("I", 23)) mult = mult.times(1e15)
        if (hasUpgrade("I", 121)) mult = mult.times(upgradeEffect("I", 121))
        if (hasUpgrade("I", 122)) mult = mult.times(upgradeEffect("I", 122))
        if (player.I.feature.a) mult = mult.times(tmp.A.atomeff)
        if (inChallenge("E", 12)) mult = mult.pow(0.01)

        
        if (player[this.layer].reachInf && !player.breakInf) mult = new Decimal(0)
        

        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)
        if (inChallenge("C", 15) || inChallenge("G", 15)) exp = new Decimal(0.25)
        if (layerF.isTrading("BarginTeam")) exp = exp.add(layerF.effect("BarginTeam").min(0.15))
        
        return exp
    },
    effect() {
        let p = new Decimal(0.1)
        if (hasUpgrade("B", 22)) p = p.times(3)
        let effect = player.B.total.pow(p).add(1)
        
        if (hasUpgrade("B", 32)) effect = effect.pow(2)
        if (hasUpgrade("A", 46)) effect = effect.times(1.4)


        if (inChallenge("G", 15)) {
            if (challengeCompletions("G", 15) == 4) {
                effect = new Decimal(1.2).pow(effect)
                if (effect.gte("1e500")) {
                    effect = new Decimal("1e500")
                }
            }
            else {
                effect = new Decimal(1.1).pow(effect)
                if (effect.gte(1e150)) {
                effect = new Decimal(1e150)
            }}
        }
        return effect
    },
    effectDescription() {
        return "but your total B boosts A by "+format(this.effect())+"x"
    },
    branches: ["A"],
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "b", description: "b: Reset for B", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){
        if (hasUpgrade("A", 26)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    upgrades: {
        11: {
            title: "Back to the beginning",
            description: "2x LP",
            cost: new Decimal(2),
            unlocked() {return true},
        },
        12: {
            title: "Rebirth",
            description: "2x A",
            cost: new Decimal(2),
            unlocked() {return hasUpgrade("B", 11)},
        },
        13: {
            title: "Two Birds",
            description: "Boost LP based on B",
            cost: new Decimal(3),
            unlocked() {return hasUpgrade("B", 12)},
            effectCap() {
                let cap = new Decimal(1e15)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = player.B.points.add(1).log(10).add(1)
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
        },
        14: {
            title: "Two Stones",
            description: "Boost LP based on A",
            cost: new Decimal(3),
            unlocked() {return hasUpgrade("B", 13)},
            effectCap() {
                let cap = new Decimal(10)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = player.A.points.add(1).log(15).add(1)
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
        },
        15: {
            title: "Double Trouble",
            description: "2x LP & A",
            cost: new Decimal(3),
            unlocked() {return hasUpgrade("B", 14)},
        },
        16: {
            title: "B for Buyables",
            description: "Unlock a buyable",
            cost: new Decimal(5),
            unlocked() {return hasUpgrade("B", 15)},
        },
        21: {
            title: "Big Complex",
            description: "Under 10 points, boost points by 100x, but if you have a specific upgrade boost points by 5x always, otherwise boost points by 1.5x",
            cost: new Decimal(5),
            effect() {
                if (hasUpgrade("C", 16)) {
                    return new Decimal(5)
                }
                else if (player.points.lte(10)) {
                    return new Decimal(100)
                }
                else {
                    return new Decimal(1.5)
                }
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+"x"
            },
            unlocked() {return hasUpgrade("B", 16)},
        },
        22: {
            title: "B for Boost",
            description: "Boost the layer effect for B",
            cost: new Decimal(4),
            unlocked() {return hasUpgrade("B", 21)},
        },
        23: {
            title: "Apgrades",
            description: "1.2x more A and more A upgrades",
            cost: new Decimal(10),
            unlocked() {return hasUpgrade("B", 22)},
        },
        24: {
            title: "Bassive generation",
            description: "Generate 1% of your B reset and 10% of your A reset every second but you can only generate up to a certain amount of B, also does not generate while offline.",
            cost: new Decimal(50),
            effect() {
                let cap = new Decimal(100)
                if (hasUpgrade("B", 26)) {cap = cap.times(3)}
                if (hasUpgrade("B", 33)) {cap = cap.pow(3)}
                if (hasUpgrade("C", 21)) {cap = cap.pow(1.5)}
                if (hasChallenge("C", 14)) {cap = cap.pow(10)}
                if (hasUpgrade("E", 22)) {cap = cap.pow(25)}
                if (hasUpgrade("F", 25)) {cap = cap.pow(player.F.product)}
                if (hasUpgrade("I", 14)) {cap = cap.pow(player.I.infinities.add(1))}
                return cap
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+" B"
            },
            unlocked() {return hasUpgrade("B", 23)},
        },
        25: {
            title: "Buyable boost",
            description: "Bottom Layer Boost effect is squared",
            cost: new Decimal(125),
            unlocked() {return hasUpgrade("B", 24)},
        },
        26: {
            title: "Big more!",
            description: "Triple how much B you can passively generate",
            cost: new Decimal(200),
            unlocked() {return hasUpgrade("B", 25)},
        },
        31: {
            title: "Buyable 2",
            description: "Unlock a new buyable",
            cost: new Decimal(500),
            unlocked() {return hasUpgrade("B", 26)},
        },
        32: {
            title: "Big Jump",
            description: "The layer effect for B is squared",
            cost: new Decimal(10000),
            unlocked() {return hasUpgrade("B", 31)},
        },
        33: {
            title: "Bassive Generation ^ 3",
            description: "Square how much B you can passively generate",
            cost: new Decimal(25000),
            unlocked() {return hasUpgrade("B", 32)},
        },
        34: {
            title: "Bassive Generation 2",
            description: "Generate 10% of your B",
            cost: new Decimal(50000),
            unlocked() {return hasUpgrade("B", 33)},
        },
        35: {
            title: "Bottom Layer Support Support",
            description: "Square the amount of times you can buy BLS",
            cost: new Decimal(150000),
            unlocked() {return hasUpgrade("B", 34)},
        },
        36: {
            title: "Basket of A's",
            description: "6x A",
            cost: new Decimal(2e9),
            unlocked() {return hasUpgrade("B", 35)},
        },
        41: {
            title: "Vault of A's",
            description: "15x A",
            cost: new Decimal(1.5e11),
            unlocked() {return hasUpgrade("B", 36)},
        },
        42: {
            title: "Vault of LP's",
            description: "30x LP",
            cost: new Decimal(5e13),
            unlocked() {return hasUpgrade("B", 41)},
        },
        43: {
            title: "A of LP's",
            description: "Boost LP based on A",
            cost: new Decimal(1e15),
            unlocked() {return hasUpgrade("B", 42)},
            effectCap() {
                let cap = new Decimal(1e3)


                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = player.A.points.add(1).log(10).add(1)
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
        },
        44: {
            title: "Beyond Infinity (almost)",
            description: "Cube the Bottom Layer Support buy limit",
            cost: new Decimal(1e35),
            unlocked() {return hasUpgrade("B", 43)},
        },
        45: {
            title: "Big number simulator",
            description: "20x LP",
            cost: new Decimal(1e40),
            unlocked() {return hasUpgrade("E", 34)},
        },
        46: {
            title: "Bigger number simulator",
            description: "200x LP",
            cost: new Decimal(1e41),
            unlocked() {return hasUpgrade("B", 45)},
        },
        
    },
    buyables: {
        11: {
            title: "Bottom Layer Support",
            description: "Boost A and LP<br>",
            purchaseLimit() {
                let limit = new Decimal(25)

                if (hasUpgrade("B", 35)) {limit = limit.pow(2)}
                if (hasUpgrade("B", 44)) {limit = limit.pow(3)}
                if (hasUpgrade("&", 74)) {limit = limit.pow(2)}

                return limit.floor()
            },
            purchaseGain() {
                let x

                x = new Decimal(1).add(tmp.B.buyperbuybp)

                return x
            },
            unlocked() {return hasUpgrade("B", 16)},
            cost(x) {
                return x.div(this.purchaseGain()).pow(2)
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " B" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " B" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sub(this.cost()).gte(0)){
                    if (!hasUpgrade("&", 72)) {
                        player[this.layer].points = player[this.layer].points.sub(this.cost())
                    }
                    let gain = this.purchaseGain()
                    if (getBuyableAmount(this.layer, this.id).add(gain).gte(this.purchaseLimit())) {
                        setBuyableAmount(this.layer, this.id, this.purchaseLimit())
                    }
                    else {
                        setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(gain))
                    }
                }
            },
            effect(x) {
                let eff = x.add(1)
                if (hasUpgrade("B", 25)) eff = eff.pow(2)
                eff = eff.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.b).add(1) : 1).pow(x.min(500)))
                eff = eff.times(tmp.B.bpmult)
                return eff
            },
        },
        12: {
            title: "Big B boost",
            description: "Boost B",
            purchaseLimit() {
                let limit = new Decimal(25)

                if (hasUpgrade("&", 74)) {limit = limit.pow(2)}

                return limit.floor()
            },
            purchaseGain() {
                let x

                x = new Decimal(1).add(tmp.B.buyperbuybp)

                return x
            },
            unlocked() {return hasUpgrade("B", 31)},
            cost(x) {
                return new Decimal(50).pow(x.div(this.purchaseGain()))
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " B" + "<br>Bought: " + format(getBuyableAmount(this.layer, this.id)) + "/"+this.purchaseLimit()+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " B" + "<br>Bought: " + format(getBuyableAmount(this.layer, this.id)) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sub(this.cost()).gte(0)){
                    if (!hasUpgrade("&", 72)) {
                        player[this.layer].points = player[this.layer].points.sub(this.cost())
                    }


                    let gain = this.purchaseGain()
                    if (getBuyableAmount(this.layer, this.id).add(gain).gte(this.purchaseLimit())) {
                        setBuyableAmount(this.layer, this.id, this.purchaseLimit())
                    }
                    else {
                        setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(gain))
                    }
                }
            },
            effect(x) {
                let eff = new Decimal(2).times(x.add(1))
                eff = eff.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.b).add(1) : 1).pow(x.min(500)))
                eff = eff.times(tmp.B.bpmult)
                return eff
            },
        },
        21: {
            title: "Buffed LP",
            description: "Boost LP unaffected by challenge effect",
            purchaseLimit() {
                let limit = new Decimal(100)


                return limit.floor()
            },
            unlocked() {return inChallenge("G", 14)},
            cost(x) {
                return new Decimal(1).add(x.times(x.add(1).log(2).floor().max(1)))
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " B" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: +"+format(buyableEffect(this.layer, this.id))
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " B" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: +"+format(buyableEffect(this.layer, this.id))
                }
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sub(this.cost()).gte(0)){
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effect(x) {
                let eff = new Decimal(1.5).pow(x.pow(1.05))

                return eff
            },
        },
        31: {
            title: "Buyable 1",
            description() {return "Base generation"},
            purchaseLimit() {
                let limit = new Decimal(100)

                limit = limit.times(new Decimal(2).pow(player.B.br))


                return limit.floor()
            },
            unlocked() {return player.I.feature.b},
            cost(x) {
                return new Decimal(2).pow(x).sub(1)
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: +"+format(buyableEffect(this.layer, this.id))
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))
                }
            },
            canAfford() {
                return player.B.power.gte(this.cost())
            },
            buy() {
                if (!hasUpgrade("&", 102)) {
                    player.B.power = player.B.power.sub(this.cost())
                }
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = (x)

                eff = eff.times(new Decimal(2).pow(player.B.br))

                return eff
            },
            style() {
                return {
                    "height": "125px",
                    "width": "225px",
                }
            }
        },
        32: {
            title: "Buyable 2",
            description() {return "Gain multiplier"},
            purchaseLimit() {
                let limit = new Decimal(20)
                limit = limit.times(new Decimal(2).pow(player.B.br))


                return limit.floor()
            },
            unlocked() {return player.I.feature.b},
            cost(x) {
                return new Decimal(2).pow(x).times(10)
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player.B.power.gte(this.cost())
            },
            buy() {
                if (!hasUpgrade("&", 102)) {
                    player.B.power = player.B.power.sub(this.cost())
                }
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(1.5).pow(x)

                return eff
            },
            style() {
                return {
                    "height": "125px",
                    "width": "225px",
                }
            }
        },
        33: {
            title: "Buyable 3",
            description() {return "Gain multiplier"},
            purchaseLimit() {
                let limit = new Decimal(30)
                limit = limit.times(new Decimal(2).pow(player.B.br))


                return limit.floor()
            },
            unlocked() {return player.I.feature.b},
            cost(x) {
                return new Decimal(2).pow(x).times(100)
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player.B.power.gte(this.cost())
            },
            buy() {
                if (!hasUpgrade("&", 102)) {
                    player.B.power = player.B.power.sub(this.cost())
                }
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(1.25).pow(x)

                return eff
            },
            style() {
                return {
                    "height": "125px",
                    "width": "225px",
                }
            }
        },
        34: {
            title: "Buyable 4",
            description() {return "Gain multiplier"},
            purchaseLimit() {
                let limit = new Decimal(40)
                limit = limit.times(new Decimal(2).pow(player.B.br))


                return limit.floor()
            },
            unlocked() {return player.I.feature.b},
            cost(x) {
                return new Decimal(2).pow(x).times(1000)
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player.B.power.gte(this.cost())
            },
            buy() {
                if (!hasUpgrade("&", 102)) {
                    player.B.power = player.B.power.sub(this.cost())
                }
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(1.125).pow(x)

                return eff
            },
            style() {
                return {
                    "height": "125px",
                    "width": "225px",
                }
            }
        },
        35: {
            title: "Buyable 5",
            description() {return "Gain multiplier"},
            purchaseLimit() {
                let limit = new Decimal(50)
                limit = limit.times(new Decimal(2).pow(player.B.br))


                return limit.floor()
            },
            unlocked() {return player.I.feature.b},
            cost(x) {
                return new Decimal(2).pow(x).times(10000)
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player.B.power.gte(this.cost())
            },
            buy() {
                if (!hasUpgrade("&", 102)) {
                    player.B.power = player.B.power.sub(this.cost())
                }
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(1.0625).pow(x)

                return eff
            },
            style() {
                return {
                    "height": "125px",
                    "width": "225px",
                }
            }
        },
        36: {
            title: "Buyable Reset",
            description() {return "Reset buyables but 2x boost to base and caps"},
            purchaseLimit() {
                let limit = new Decimal(5)


                return limit.floor()
            },
            unlocked() {return player.I.feature.b},
            cost(x) {
                let c = new Decimal(1e9).pow(new Decimal(2).pow(x))

                if (x.gte(3)) c = c.div(1e22)

                return c
            },
            display() {
                if (this.purchaseLimit) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " BP" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player.B.power.gte(this.cost())
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player.B.buyables[31] = new Decimal(0)
                player.B.buyables[32] = new Decimal(0)
                player.B.buyables[33] = new Decimal(0)
                player.B.buyables[34] = new Decimal(0)
                player.B.buyables[35] = new Decimal(0)
                player.B.power = new Decimal(0)
                player.B.br = player.B.br.add(1)
            },
            effect(x) {
                return new Decimal(2).pow(x)
            },
            style() {
                return {
                    "height": "125px",
                    "width": "225px",
                }
            }
        },
    },
    clickables: {
        11: {
            title: "Autobuy",
            canClick() {return true},
            onClick() {
                player.auto.bbuyables = !player.auto.bbuyables
            },
            display() {
                if (player.auto.bbuyables) {
                    return "Enabled"
                }
                else {
                    return "Disabled"
                }
            },
            unlocked() {
                return hasUpgrade("&", 71)
            }
            
        },
        12: {
            title: "Popups",
            canClick() {return true},
            onClick() {
                tmp.B.milestonePopups = !tmp.B.milestonePopups
            },
            display() {
                if (tmp.B.milestonePopups) {
                    return "Enabled"
                }
                else {
                    return "Disabled"
                }
            },
            
        },

        21: {

        }
    },
    milestones: {
        1: {
            requirementDescription: "25 B",
            effectDescription: "2x LP",
            unlocked() {return true},
            done() {return player.B.points.gte(25)},
        },
        2: {
            requirementDescription: "50 B & 7 Bottom Layer Support",
            effectDescription: "10x LP & A",
            unlocked() {return true},
            done() {return player.B.points.gte(50) && getBuyableAmount("B", 11).gte(7)},
        },
        3: {
            requirementDescription: "100 B & 10 Bottom Layer Support",
            effectDescription: "25x LP & A and half the B requirement",
            unlocked() {return true},
            done() {return player.B.points.gte(100) && getBuyableAmount("B", 11).gte(10)},
        },
        4: {
            requirementDescription: "2500 B & 25 Bottom Layer Support",
            effectDescription: "100x LP",
            unlocked() {return true},
            done() {return player.B.points.gte(2500) && getBuyableAmount("B", 11).gte(25)},
        },
        5: {
            requirementDescription: "10000 B",
            effectDescription: "250x LP",
            unlocked() {return true},
            done() {return player.B.points.gte(10000)},
        },
        6: {
            requirementDescription: "15000 B",
            effectDescription: "10x B",
            unlocked() {return true},
            done() {return player.B.points.gte(15000)},
        },
        7: {
            requirementDescription: "500000 B",
            effectDescription: "25x B",
            unlocked() {return true},
            done() {return player.B.points.gte(500000)},
        },
        8: {
            requirementDescription: "2.7e7 B & 125 Bottom layer support & 5 Big B boost",
            effectDescription: "100x B",
            unlocked() {return true},
            done() {return player.B.points.gte(2.7e7) && getBuyableAmount("B", 11).gte(125) && getBuyableAmount("B", 12).gte(5)},
        },
    },

    buyperbuybp() {
        let x = new Decimal(1)

        x = player.B.power.add(1).log(10).pow(5)

        return x
    },
    bpmult() {
        let x = new Decimal(1)

        x = player.B.power.add(1).log(2).pow(4).add(1)

        return x
    },
    tabFormat: {
        "Main": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "upgrades",
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Buyables": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickable", [11]],
                ["buyables",[1]],
                "blank",
            ],
    
            unlocked() {return hasUpgrade("B", 16)}
        },
        "Milestones": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickable", [12]],
                "milestones",
                "blank",
            ],
    
            unlocked() {return hasAchievement("Ach", 21)}
        },
        "Power": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", function() { 
                    return 'You have <h2 style="color: orange; text-shadow: 0px 0px 10px orange; display: inline;">' + format(player.B.power, 2) + '</h2><span> Buyable Power</span><br>You are getting <h2 style="color: orange; text-shadow: 0px 0px 10px orange; display: inline;">' + format(player.B.powergain) + '</h2><span> Buyable Power per second '+(player.B.bpsoftcap.gt(1) ? "(/"+format(player.B.bpsoftcap)+" softcap)" : "")+'</span><br><br>Your BP is boosting: <br>';
                }],
                ["display-text", function() { 
                    return 'Buyable effect by <h2 style="color: orange; text-shadow: 0px 0px 10px orange; display: inline;">' + format(tmp.B.bpmult, 2) + 'x</h2>'
                }],
                ["display-text", function() { 
                    return 'Buyable bought on purchase by <h2 style="color: orange; text-shadow: 0px 0px 10px orange; display: inline;">+' + format(tmp.B.buyperbuybp, 2) + '</h2>'
                }],
                
                "blank",
                ["buyable", 31],
                ["buyable", 32],
                ["buyable", 33],
                ["buyable", 34],
                ["buyable", 35],
                ["buyable", 36],
                "blank",
            ],
    
            unlocked() {return player.I.feature.b}
        },
    },
    
})
