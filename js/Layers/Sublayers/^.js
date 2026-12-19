

addLayer("^", {
    name: "^", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "^", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: "side", // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
        shown: false,
        points: new Decimal(0),

        ore: {
            maxhealth: new Decimal(15),
            health: new Decimal(15),
            text: "ju"
        },

        inventory: [],

        damage: new Decimal(1),




        trueclicks: new Decimal(0),
    }},
    color: "rgb(131, 0, 231)",
    requires: new Decimal(Infinity), // Can be a function that takes requirement increases into account
    resource: "^", // Name of prestige currency
    baseAmount() {return player.A.points}, // Get the current amount of baseResource
    type: "none", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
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


    },


    resetprevgame() {
        if (!player.switchedtominergame) {
            delete player["^"].earn
            delete player["^"].clicks
            delete player["^"].chargedpoints
            delete player["^"].modbonus
            delete player["^"].enabledmods
            delete player["^"].currentmod
            delete player["^"].highestmod
            delete player["^"].earncap

            player["^"].upgrades = []
            player["^"].points = new Decimal(0)
            player.switchedtominergame = true
        }
    },

    
    row: "side", // Row the layer is in on the tree (0 is the first row)
    resetsNothing: true,
    layerShown(){
        if (player.D.points.gte(1)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown
    },
    clickables: {
        11: {
            title: "Mine",
            canClick() {return true},
            onClick() {
                player["^"].ore.health = player["^"].ore.health.sub(player["^"].damage)
            },
            display() {
                return ""
            },
            unlocked() {
                return true
            }
        },
    },



    upgrades: {
        11: {
            title: "",
            description: "+0.1 ^ earn",
            cost: new Decimal(15),
            unlocked() {return true},
        },
    },
    milestones: {
    },
    buyables: {
    },
    bars: {
        ore: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return player["^"].ore.health+"/"+player["^"].ore.maxhealth},
            progress() { return player["^"].ore.health.div(player["^"].ore.maxhealth) },
            fillStyle() {
                return {"background": "red"}
            }
        },
    },
    grid: {
        rows: 4, // If these are dynamic make sure to have a max value as well!
        cols: 5,
        getStartData(id) {
            return {
                
            }
        },
        getUnlocked(id) { // Default
            return true
        },
        getCanClick(data, id) {
            return true
        },
        onClick(data, id) { 
            player[this.layer].grid[id]++
        },
        getDisplay(data, id) {
            return data 
        },

    },
    tabFormat: {
        "^": {
            content: [
                "main-display",
                "blank",
                ["upgrades",[1,2,3,4,5,6,7]],
                ["display-text", () => {
                    return player["^"].ore.text
                }],
                ["bar", "ore"],
                ["clickable",[11]],
                ["infobox", "minigame"],
            ],
    
            unlocked() {return true}
        },
        "Inventory": {
            content: [
                "grid",
                "blank",
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Achievements": {
            content: [
                "main-display",
                "blank",
                "achievements",
                "blank",
            ],
    
            unlocked() {return true}
        },
    },
    achievements: {
        11: {
            name: "Legacy",
            done() {
                return player.D.points.gte(1)
            },
            tooltip() {
                return "You had "+player["^"].trueclicks+" clicks in the legacy minigame!"
            }
        },
    }
})

let mining_game = {
    ore: {
        "Stone": {
            chance: 0.1,
            health: new Decimal(10),
            
        }
    }
}