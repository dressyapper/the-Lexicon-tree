addLayer("&", {
    name: "&", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "&", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
        shown: false,
        
		points: new Decimal(0),
        keep: {
            upgs: []
        },

        unlockedextra: false,
        resetrow: 3, //the minimum row reset to be done for & to reset and not save everything

    }},
    color: "rgb(91, 91, 91)",
    glowColor: "rgb(150,150,150)",
    requires: new Decimal(1e20), // Can be a function that takes requirement increases into account
    resource: "&", // Name of prestige currency
    baseResource: "A", // Name of resource prestige is based on
    baseAmount() {return player.A.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 
        let keep = []

        if (hasUpgrade("$", 12)) {keep.push("upgrades")}

        layerDataReset(this.layer, keep)

    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    resetsNothing: true,
    branches: ["A"],
    gameview() {
        return 0
    },
    layerShown(){
        if (hasUpgrade("$",11) || hasMilestone("A", 2)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    constant() {
        if (!player.paused) {
            if (hasUpgrade("&", 71) && player.auto.bbuyables && !inChallenge("C", 14)) {
                buyBuyable("B", 11)
                if (hasUpgrade("B", 31)) {
                    buyBuyable("B", 12)
                }
            }   

            if (hasUpgrade("&", 83) && hasUpgrade("F", 61)) {
                buyBuyable("F", 11)
            }
            if (hasUpgrade("&", 81) && hasMilestone("A", 3)) {
                buyBuyable("A", 11)
            }
            if (hasUpgrade("&", 101)) {
                buyBuyable("A", 21)
                if (hasMilestone("A", 5)) {
                    buyBuyable("A", 22)
                }
            }
            if (hasUpgrade("&", 92)) {
                buyBuyable("B", 36)
                buyBuyable("B", 32)
                buyBuyable("B", 33)
                buyBuyable("B", 34)
                buyBuyable("B", 35)
                buyBuyable("B", 31)
            }
            if (hasUpgrade("&", 103)) {
                clickClickable(")", 11)
            }
        }
    },

    update(diff) {
        if (hasUpgrade("$", 16)) {
            addPoints("&", tmp.A.ampersandformula.times(0.001).times(diff))
        }
    },
    infoboxes: {
        format: {
            title: "Format",
            body: "Reset A to earn & for upgrades relating to automation<br>FORMAT: {TYPE}-{LAYER}{ID}<br>Example:<br> U-A11 would be the upgrade of the A layer with id 11, or the first upgrade of the first row<br> M-B2 would be the second milestone of layer B<br>U-B12-16 would be all upgrades between the upgrades with the id 12 and 16",
        }
    },
    upgrades: {
        11: {
            title: "& Introduction",
            description: "Automate A upgrades",
            cost: new Decimal(1),
            unlocked() {return true},
            onPurchase() {
   
            }
        },
        12: {
            title: "Automator II",
            description: "Automate B upgrades",
            cost: new Decimal(1e60),
            unlocked() {return hasAchievement("Ach", 26)},
            onPurchase() {
  
            }
        },
        13: {
            title: "Automator III",
            description: "Automate C upgrades",
            cost: new Decimal(1e180),
            unlocked() {return hasAchievement("Ach", 41)},
            onPurchase() {
  
            }
        },
        14: {
            title: "Automator IV",
            description: "Automate D upgrades",
            cost: new Decimal(1e240),
            unlocked() {return hasAchievement("Ach", 51)},
            onPurchase() {
  
            }
        },
        15: {
            title: "Automator V",
            description: "Automate E upgrades",
            cost: new Decimal("1e480"),
            unlocked() {return hasAchievement("Ach", 63)},
            onPurchase() {
  
            }
        },
        16: {
            title: "Automator 6",
            description: "Automate F upgrades",
            cost: new Decimal("1e600"),
            unlocked() {return hasAchievement("Ach", 72)},
        },
        21: {
            title: "Automator 7",
            description: "Automate G upgrades",
            cost: new Decimal("1e720"),
            unlocked() {return hasAchievement("Ach", 76)},
        },
        22: {
            title: "Automator 8",
            description: "Automate H upgrades",
            cost: new Decimal("1e900"),
            unlocked() {return hasAchievement("Ach", 81)},
        },

        71: {
            title: "B Buyable Automator",
            description: "Buy both B buyables constantly",
            cost: new Decimal(1e100),
            unlocked() {return true},
            onPurchase() {
                player.auto.bbuyables = true
            }
        },
        72: {
            title: "B Buyable? More like B requirementable! im sorry.",
            description: "Both B buyables no longer take away B",
            cost: new Decimal(1e200),
            unlocked() {return true},
        },
        73: {
            title: "B buyable keepers",
            description: "B buyables do not reset on prestige",
            cost: new Decimal(1e300),
            unlocked() {return true},
        },
        74: {
            title: "B buyables go to infinity",
            description: "Square both B buyables purchase limit",
            cost: new Decimal("1e400"),
            unlocked() {return true},
        },
        81: {
            title: "Akeep buyable",
            description: "Keep & Autobuy Ampersand booster",
            cost: new Decimal("1e520"),
            unlocked() {return true},
        },
        82: {
            title: "Factory Supplier",
            description: "Gain passive energy drinks every second based on product",
            cost: new Decimal("1e600"),
            effect() {
                return player.F.product.add(1).log(10).times(5).pow(player.F.product.add(1).log(1e10).max(1))
            },
            effectDisplay() {
                if (this.effect().gte(Infinity)) {
                    return "+"+format(upgradeEffect(this.layer, this.id))+" (CAPPED)"
                }
                else {
                    return "+"+format(upgradeEffect(this.layer, this.id))+""
                }
            },
            unlocked() {return player.H.total.gte(100) || hasUpgrade("H", 82) || player.I.infinities.gte(1) || hasUpgrade(this.layer, this.id)},
        },
        83: {
            title: "AutoEnergyFactory",
            description: "Buy Energy Factories constantly",
            cost: new Decimal("1e720"),
            unlocked() {return player.H.total.gte(1000) || hasUpgrade(this.layer, this.id)},
        },
        84: {
            title: "AutoFactory",
            description: "Autobuy Factories as soon as you can reset for them",
            cost: new Decimal("1e700"),
            unlocked() {return player.I.infinities.gte(10) || hasUpgrade(this.layer, this.id)},
        },
        91: {
            title: "AutoEnergyReset",
            description: "Auto reset energy as soon as you can reset for it",
            cost: new Decimal("1e800"),
            unlocked() {return player.I.infinities.gte(2) || hasUpgrade(this.layer, this.id)},
        },
        92: {
            title: "idk what to name these anymore",
            description: "Constantly buy Buyable Power buyables",
            cost: new Decimal("1e850"),
            unlocked() {return player.B.power.gte(1e50) || hasUpgrade(this.layer, this.id)},
        },
        93: {
            title: "Why is this infront of B feature",
            description: "Atom reset is based off A reset past 1.79e308 instead of 1",
            cost: new Decimal("1e850"),
            unlocked() {return player.A.atoms.gte(300) || hasUpgrade(this.layer, this.id)},
        },
        94: {
            title: "Atomic Generation",
            description: "They say matter cannot be created or destroyed... Generate 100% of your atom reset.",
            cost: new Decimal("1e900"),
            unlocked() {return player.A.atoms.gte(500) || hasUpgrade(this.layer, this.id)},
        },
        101: {
            title: "700th Atom automation upgrade",
            description: "Autobuy Atom Buyables and they do not take Atoms anymore.",
            cost: new Decimal("1e1000"),
            unlocked() {return player.A.atoms.gte(600) || hasUpgrade(this.layer, this.id)},
        },
        102: {
            title: "200th BP upgrade",
            description: "BP buyables no longer takes BP",
            cost: new Decimal("1e1000"),
            unlocked() {return player.B.power.gte(1e53) || hasUpgrade(this.layer, this.id)},
        },
        103: {
            title: "Achievement 118",
            description: "Sacrifice is constant and doesnt reset anything",
            cost: new Decimal("1e1050"),
            unlocked() {return player[")"].energy.gte(1e30) || hasUpgrade(this.layer, this.id)},
        },
        104: {
            title: "Generator Completonator",
            description: "Every generator you reset for give you 1 random AntiGenerator completion",
            cost: new Decimal("1e1200"),
            unlocked() {return player.F.points.gte(30) || hasUpgrade(this.layer, this.id)},
        },
    },

    milestones: {
        1: {
            requirementDescription: "1e9 &",
            effectDescription: "Improve the & gain formula",
            unlocked() {return true},
            done() {return player["&"].points.gte(1e9)},
        },
        2: {
            requirementDescription: "1e100 &",
            effectDescription: "Unlock extras",
            unlocked() {return true},
            done() {return player["&"].points.gte(1e100)},
        },
    },
    tabFormat: {
        "Automation": {
            content: [
                "main-display",
                ["display-text", function() {
                    if (tmp.A.ampersandformula.lt(0.01)) {
                        let x = "On A reset, you will earn >0.01 &"
                        return x
                    }
                    else {
                        let x = "On A reset, you will earn "+formatWhole(tmp.A.ampersandformula)+"   &"
                        return x
                    }
                }],
                "blank",
                ["upgrades", [1,2,3,4]],
                "blank",
                ["infobox", "format"],
            ],
    
            unlocked() {return true}
        },
        "Extra": {
            content: [
                "main-display",
                ["display-text", function() {
                    if (tmp.A.ampersandformula.lt(0.01)) {
                        let x = "On A reset, you will earn >0.01 &"
                        return x
                    }
                    else {
                        let x = "On A reset, you will earn "+formatWhole(tmp.A.ampersandformula)+"   &"
                        return x
                    }
                }],
                "blank",
                ["upgrades", [7,8,9,10,11,12]],
                "blank",
                ["infobox", "format"],
            ],
    
            unlocked() {
                return hasMilestone("&", 2) || hasUpgrade("&", 71)
            }
        },
        "Milestones": {
            content: [
                "main-display",
                "blank",
                "milestones",
                "blank",
            ],
    
            unlocked() {return hasAchievement("Ach", 21)}
        },
    },
})
