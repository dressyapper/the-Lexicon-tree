addLayer("H", {
    name: "H", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "H", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "rgb(255, 127, 255)",
    milestonePopups: true,
    requires() {
        let req = new Decimal(1e55)
        if (hasUpgrade("I", 123)) req = req.div(player["%"].points)




        return req
    },
    autoUpgrade() {
        return hasUpgrade("&", 22)
    }, // Can be a function that takes requirement increases into account
    resource: "H", // Name of prestige currency
    baseResource: "GPS", // Name of resource prestige is based on
    baseAmount() {return player.G.gps}, // Get the current amount of baseResource
    type: "custom", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["G", "H"],
    getResetGain() {
        let x = new Decimal(player.G.gps).div(tmp[this.layer].requires).pow(1.5)

        if (x.gte(10000)) {
            x = new Decimal(10000).add((player.G.gps).div(tmp[this.layer].requires).pow(new Decimal(1)))
        }

        return x.floor().min(this.cap())
    },
    cap() {
        let c = new Decimal(100000)

        c = c.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.h).add(1) : 1))
        return c
    },
    getNextAt() {
        let x = new Decimal(tmp[this.layer].requires)
        return x
    },
    canReset() {
        if (this.getResetGain().gte(1)) {
            return true
        }
        else {
            return false
        }
    },
    reachedinf() {
        if (player[this.layer].points.gte(1.79e308)) {
            player[this.layer].points = new Decimal(1.79e308)
            player[this.layer].reachInf = true
        }
        else {
            player[this.layer].reachInf = false
        }
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade("I", 11)) mult = mult.times(10)
        if (hasUpgrade("I", 13)) mult = mult.times(upgradeEffect("I", 13))
        if (hasUpgrade("I", 11)) mult = mult.times(tmp.A.atomeff)
            
        return mult
    },
    onPrestige(gain) {

    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = []

        layerDataReset(this.layer, keep)

    },
    prestigeButtonText() {
        try {
            return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""} ${this.getResetGain().gte(this.cap()) ? "(CAPPED)" : ""}`
        }
        catch {
            return "Please wait..."
        }
    },
    passiveGeneration() {
        let pg = new Decimal(0)
        function cangenerate() {
            let cangen = false


            return cangen
        }

        if (hasUpgrade("I", 14)) pg = pg.add(0.1)





        if (!cangenerate()) {
            pg = new Decimal(0)
        }
        return pg
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)


        return exp
    },
    row: 8, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "h", description: "H: Reset for H", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){
        if (hasChallenge("G", 22)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    infoboxes: {
        start: {
            title: "The beginning",
            body: "Welcome to the Alphabet tree! This is going to be pretty long so good luck!<br>LP = Lexiconal Points",
        },
    },  
    effect() {
        let effect = player.H.total.add(1).log(10).div(25).add(1)

        effect = effect.min(1.5)



        return effect
    },
    effectDescription() {
        let x = "and your total Hydrogen boost LP by ^"+format(this.effect())+(this.effect().gte(1.5) ? "(CAPPED)" : "")
        return x
    },
    upgrades: {
        11: {
            title: "Happy layer",
            description: "^1.2 LP gain",
            cost: new Decimal(100),
            unlocked() {return true},
        },
        12: {
            title: "A good boost",
            description: "^1.1 A multiplier",
            cost: new Decimal(150),
            unlocked() {return hasUpgrade("H", 11)},
        },
        13: {
            title: "Boost of Exponentiality",
            description: "^1.08 B multiplier",
            cost: new Decimal(200),
            unlocked() {return hasUpgrade("H", 12)},
        },
        14: {
            title: "Cost worthy boost",
            description: "^1.06 C multiplier",
            cost: new Decimal(250),
            unlocked() {return hasUpgrade("H", 13)},
        },
        15: {
            title: "Disco Exponent",
            description: "^1.04 D multiplier",
            cost: new Decimal(300),
            unlocked() {return hasUpgrade("H", 14)},
        },
    },
    milestones: {
        1: {
            requirementDescription: "100 Total H",
            effectDescription: "Unlock 2 buyables",
            unlocked() {return true},
            done() {return player.H.total.gte(100)},
        },
        2: {
            requirementDescription: "2000 Total H",
            effectDescription: "100x F product",
            unlocked() {return true},
            done() {return player.H.total.gte(2000)},
        },
    },
    buyables: {
        11: {
            title: "HydroFlux",
            description: "LP boost",
            purchaseLimit: function() {
                let limit = new Decimal(10)

                return limit.floor()
            },
            unlocked() {return hasMilestone("H", 1)},
            cost(x) {
                return new Decimal(1.2).pow(x).times(100).pow(x.div(5).max(1))
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " H" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " H" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
                }
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(1.1).pow(x.div(5))

                return eff
            },
        },
        12: {
            title: "HydroPower",
            description: "A-G boost",
            purchaseLimit: function() {
                let limit = new Decimal(5)

                return limit.floor()
            },
            unlocked() {return hasMilestone("H", 1)},
            cost(x) {
                return new Decimal(1.5).pow(x).times(100)
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " H" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " H" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
                }
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(2).pow(x.div(10))

                return eff
            },
        },
    },
    clickables: {
        11: {
            title: "Popups",
            canClick() {return true},
            onClick() {
                tmp.A.milestonePopups = !tmp.A.milestonePopups
            },
            display() {
                if (tmp.A.milestonePopups) {
                    return "Enabled"
                }
                else {
                    return "Disabled"
                }
            },
            
        },
    },
    tabFormat: {
        "Start": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["upgrades",[1,2,3,4,5]],
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Milestones": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickables", ["1"]],
                "milestones",
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Buyables": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "buyables",
                ["upgrades", [999]],
                "blank",
            ],
    
            unlocked() {return true}
        },
    },
})
