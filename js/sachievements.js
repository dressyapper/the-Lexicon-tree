addLayer("Sach", {
    name: "Secret Achievements", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "a", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: "side", // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        x: false,
        luckdiv: 1,
    }},
    resource: "Achievement Points",
    color: "rgb(99, 99, 99)",
    row: "side", // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true},
    tooltip: false,
    achievements: {
        "99990": {
            name: "You found me",
            done() {
                return player.Sach.x
            },
            tooltip() {
                let desc = "You found me!"
                return desc
            },
            unlocked() {
                return hasAchievement(this.layer, this.id)
            },
            style() {
                return {
                    "all": "auto",

                }
            }
        },
        "99991": {
            name: "Lucky I",
            done() {
                let rng = Math.random()
                return rng < this.rng()
            },
            rng() {
                return 1/1e4 * player.Sach.luckdiv
            },
            tooltip() {
                let desc = "You have a 1 in "+format(1/this.rng())+" chance at getting this every tick"
                return desc
            },
            style() {

            }
        },
        "99992": {
            name: "Lucky II",
            done() {
                let rng = Math.random()
                return rng < this.rng()
            },
            rng() {
                return 1/1e5 * player.Sach.luckdiv
            },
            tooltip() {
                let desc = "You have a 1 in "+format(1/this.rng())+" chance at getting this every tick"
                return desc
            },
            style() {

            }
        },
        "99993": {
            name: "Lucky III",
            done() {
                let rng = Math.random()
                return rng < this.rng()
            },
            rng() {
                return 1/1e6 * player.Sach.luckdiv
            },
            tooltip() {
                let desc = "You have a 1 in "+format(1/this.rng())+" chance at getting this every tick"
                return desc
            },
            style() {

            }
        },
        "99994": {
            name: "Lucky IV",
            done() {
                let rng = Math.random()
                return rng < this.rng()
            },
            rng() {
                return 1/1e7 * player.Sach.luckdiv
            },
            tooltip() {
                let desc = "You have a 1 in "+format(1/this.rng())+" chance at getting this every tick"
                return desc
            },
            style() {

            }
        },
        "99995": {
            name: "Lucky V",
            done() {
                let rng = Math.random()
                return rng < this.rng()
            },
            rng() {
                return 1/1e8 * player.Sach.luckdiv
            },
            tooltip() {
                let desc = "You have a 1 in "+format(1/this.rng())+" chance at getting this every tick"
                return desc
            },
            style() {

            }
        },
        "99996": {
            name: "Lucky VI",
            done() {
                let rng = Math.random()
                return rng < this.rng()
            },
            rng() {
                return 1/1e9 * player.Sach.luckdiv
            },
            tooltip() {
                let desc = "You have a 1 in "+format(1/this.rng())+" chance at getting this every tick"
                return desc
            },
            style() {

            }
        },

        11: {
            name: "Wrong way",
            done() {
                let rng = Math.random()
                return getPointGen().lte(new Decimal(2).pow(1024).pow(-1)) && !player.paused
            },
            tooltip() {
                let desc = "Get the other infinite gain (its not negative)"
                return desc
            },
            style() {

            }
        },
        12: {
            name: "Nah i'd win",
            done() {
                return player.A.points.gte(tmp.B.requires) && inChallenge("I", 12) && !inChallenge("I", 15)
            },
            tooltip() {
                let desc = "Prove an infinity challenge wrong"
                return desc
            },
            style() {

            }
        },
        13: {
            name: "GET BACK TO WORK!!!!",
            done() {
                return player["("].bell > 100
            },
            tooltip() {
                let desc = "We are trying to save someone here! They could be lost and hurt and all you are doing is..."
                return desc
            },
            style() {

            }
        },
    },
    buyables: {
        11: {
            title: "Luck Booster",
            description: "Lucky secret achievements are 1% more common<br>",
            purchaseLimit() {
                let limit = new Decimal(Infinity)

  

                return limit.floor()
            },
            unlocked() {return hasMilestone("$", 1)},
            cost(x) {
                return new Decimal(2).times(x.add(1))
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " $" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " $" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player["$"].points.gte(this.cost())
            },
            buy() {
                if (this.canAfford()){
                    player["$"].points = player["$"].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effect(x) {
                let eff = 1.01 ** x

                player.Sach.luckdiv = eff
                return eff
            },
        },
    },
    clickables: {
        11: {
            title: "hi",
            canClick() {return true},
            onClick() {
                player.Sach.x = true
            },
            display() {
            },
            style() {
                return {
                    "opacity":"0.02",
                }
            }
        },
    },
    tabFormat: {
        "Secret Achievements": {
            content: [
                ["achievements", [9999]],
                "blank",
                ["achievements", [1,2,3,4,5,6,7,8,9,10]],
                
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
                "clickables",

            ],
    
            unlocked() {return true}
        },
        ".": {
            content: [
                ["achievement", [99990]],

                "buyables",

            ],
        }
    },
})