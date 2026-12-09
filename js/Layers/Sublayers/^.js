

addLayer("^", {
    name: "^", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "^", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: "side", // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
        shown: false,

		points: new Decimal(0),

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
            title: "^ initialisation",
            description: "+0.1 ^ earn",
            cost: new Decimal(15),
            unlocked() {return true},
        },
        
        
    },
    milestones: {

    },
    buyables: {
        11: {
            title: "^ Exponential Increase",
            description: "Boost ^ exponentially",
            purchaseLimit() {
                return new Decimal(Infinity)
            },
            unlocked() {return false},
            cost(x) {
            },
            display() {
                return ""+this.description+"<br>Cost: " + format(this.cost()) + " ^" + "<br>Bought: " + getBuyableAmount(this.layer, this.id)+"<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
            },
            canAfford() {
                return true
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                eff = x

               

                return eff
            },
        },
    },
    tabFormat: {
        "^": {
            content: [
                "main-display",
                ["clickable",[11]],
                "blank",
                ["upgrades",[1,2,3,4,5,6,7]],
                ["buyables", [1]],
                ["infobox", "minigame"],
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
