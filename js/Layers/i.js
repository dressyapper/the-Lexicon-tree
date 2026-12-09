addLayer("I", {
    name: "I", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "I", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        infgain: new Decimal(1),
        infinities: new Decimal(0),
    }},
    color: "rgb(255, 255, 255)",
    milestonePopups: true,
    requires() {
        let req = new Decimal(1.79e308)
        return req
    },
    autoUpgrade() {
        return false
    }, 
    // Can be a function that takes requirement increases into account
    resource: "I", // Name of prestige currency
    baseResource: "LP", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["H", "I"],
    exponent() {
        let exp = new Decimal(2)
        return exp
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    infinitygain() {
        let i = new Decimal(1)

        i = i.times(buyableEffect("I", 11))
        if (hasUpgrade("I", 25)) i = i.times(3)
        i = i.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.i).add(1) : 1))



        player.I.infgain = i
    },
    onPrestige(gain) {
        if (hasUpgrade("$", 16)) {
            let ind = player.$.upgrades.indexOf(16)
            if (ind != -1) {
                player.$.upgrades.splice(ind, 1)
                player.$.points = player.$.points.add(2)
            }
        }
        if (hasUpgrade("$", 13)) {
            let ind = player.$.upgrades.indexOf(13)
            if (ind != -1) {
                player.$.upgrades.splice(ind, 1)
                player.$.points = player.$.points.add(2)
            }
        }

        player["&"].points = new Decimal(0)
        player["&"].upgrades = []
        setBuyableAmount("B", 11, new Decimal(0))
        setBuyableAmount("B", 12, new Decimal(0))


        if (hasMilestone("$", 1)) {
            player["$"].points =player["$"].points.add(player.I.infinities.div(100).min(1))
        }


        player.I.infinities = player.I.infinities.add(player.I.infgain)

    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = [""]

        layerDataReset(this.layer, keep)

    },
    prestigeButtonText() {
        try {
            if (!player.brokeninf) {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource}`
            }
            else {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""}`
            }
        }
        catch {
            return "Please wait..."
        }
    },
    passiveGeneration() {
        function cangenerate() {
            let cangen = false


            return cangen
        }


        if (!cangenerate()) {
            pg = new Decimal(0)
        }
        return pg
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)


        return exp
    },
    row: 9, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "i", description: "I: Reset for I", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){if (player.points.gte(1.79e308)) {
        player[this.layer].shown = true
    }
    return player[this.layer].shown},
    infoboxes: {
        start: {
            title: "Infinity",
            body: "Infinity resets everything below it, even getting rid of the $ upgrades for & and resetting it",
        },
    },  
    effect() {
        let effect = player.H.total.add(1).log(10).div(25).add(1)

        return effect
    },
    effectDescription() {
        let x = ""
        return x
    },
    upgrades: {
        11: {
            title: "Interdimensional",
            description: "10x LP-H gain",
            cost: new Decimal(1),
            unlocked() {return true},
        },
        12: {
            title: "Synergy Infinity",
            description: "Infinites boost LP",
            cost: new Decimal(1),
            effect() {
                let eff = player.I.infinities.pow(1.05)


                if (player.I.infinities.gte(1000)) {
                    eff = new Decimal(1000).pow(1.05).add(player.I.infinities.sub(970).pow(new Decimal(1.03)))
                }


                return eff
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+"x"
            },
            unlocked() {return hasUpgrade("I", 11)},
        },
        13: {
            title: "Synergy Point",
            description() {return "Total Infinity Points boost A-H capped at "+format(this.effectCap())+" (for every "+format(this.capincrease())+" infinities, cap increased by 100x)"+(this.effect().gte(this.effectCap()) ? "(CAPPED)" : "")},
            cost: new Decimal(1),
            effect() {
                let eff = new Decimal(1.05).pow(player.I.total.add(1))


                

                if (eff.gte(this.effectCap())) {
                    return this.effectCap()
                }
                else {
                    return eff
                }
            },
            effectCap() {
                let cap = new Decimal(100)

                cap = cap.times(new Decimal(15).pow(player.I.infinities.div(this.capincrease()).floor()))

                return cap
            },
            capincrease() {
                let inc = new Decimal(100)

                return inc
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+"x"
            },
            unlocked() {return hasUpgrade("I", 12)},
        },
        14: {
            title: "Infinity Factory",
            description: "25x Product AND +10% passive generation for A, B, C, D and H. B passive generation cap is raised to infinities",
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 13)},
        },
        15: {
            title: "Amperfinity",
            description: "x1e180 & gain",
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 14)},
        },
        16: {
            title: "Infinite Relationship",
            description() {return "LP-H boosts LP"},
            cost: new Decimal(1),
            effect() {
                let eff = (player.points.add(1).times(player.A.total.add(1)).times(player.B.total.add(1)).times(player.C.total.add(1)).times(player.D.total.add(1)).times(player.E.total.add(1)).times(player.F.product.add(1)).times(player.G.gps.add(1)).times(player.H.points.add(1))).pow(0.05)
                return eff
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+"x"
            },
            unlocked() {return hasUpgrade("I", 15)},
        },
        21: {
            title: "InfBuyable",
            description: "Unlock Infinity Buyables",
            cost: new Decimal(0),
            unlocked() {return hasUpgrade("I", 16)},
        },
        22: {
            title: "Perpetual Infinity",
            description() {return "Perpetual Energy is always shown and generate 10% of your energy if points are over 1e100"},
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 21)},
        },
        23: {
            title: "Static Infinity",
            description() {return "1e15x LP-G"},
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 22)},
        },
        24: {
            title: "Cost Increase Infinity",
            description() {return "1e60x &"},
            cost: new Decimal(2),
            unlocked() {return hasUpgrade("I", 23)},
        },
        25: {
            title: "Doublfinity",
            description() {return "3x Infinity gain"},
            cost: new Decimal(5),
            unlocked() {return hasUpgrade("I", 24)},
        },
        26: {
            title: "Factorinfinity",
            description() {return "1e30x LP"},
            cost: new Decimal(10),
            unlocked() {return hasUpgrade("I", 25)},
        },
    },
    milestones: {
        1: {
            requirementDescription: "100 Infinities",
            effectDescription: "Unlock %",
            unlocked() {return true},
            done() {return player.I.infinities.gte(100)},
        },
        2: {
            requirementDescription: "25000? Infinities",
            effectDescription: "Unlock the Infinity tree",
            unlocked() {return true},
            done() {return false},
        },
    },
    buyables: {
        11: {
            title: "Infinity Infinities",
            description: "2x Infinities",
            unlocked() {return hasUpgrade("I", 21)},
            cost(x) {
                if (x.eq(0)) {
                    return new Decimal(0)
                }
                else {
                    return new Decimal(1.5).pow(x)
                }
            },
            display() {
                return ""+this.description+"<br>Cost: " + format(this.cost()) + " Infinity Points " + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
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
                let eff = new Decimal(2).pow(x)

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
                ["display-text", () => {
                    return "You have "+format(player.I.infinities)+" infinites"
                }],
                ["display-text", () => {
                    if (player.I.infgain.eq(1)) {
                        return "You gain "+format(player.I.infgain)+" infinity every reset"
                    }
                    else {
                        return "You gain "+format(player.I.infgain)+" infinities every reset"
                    }
                    
                }],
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
    
            unlocked() {return hasUpgrade("I", 21)}
        },
    },
})
