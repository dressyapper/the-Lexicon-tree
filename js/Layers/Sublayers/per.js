addLayer("%", {
    name: "%", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "%", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        points: new Decimal(0),
        percension: new Decimal(0),
        totalpercension: new Decimal(0),
        unlocked: true,
        shown: false,
        resets: new Decimal(0),

        boostunlock: {
            lp: false,
            a: false,
            "&": false,
            b: false,
            c: false,
            d: false,
            e: false,
            f: false,
            g: false,
            h: false,
            i: false,
        },

        boost: {
            lp: new Decimal(0),
            a: new Decimal(0),
            "&": new Decimal(0),
            b: new Decimal(0),
            c: new Decimal(0),
            d: new Decimal(0),
            e: new Decimal(0),
            f: new Decimal(0),
            g: new Decimal(0),
            h: new Decimal(0),
            i: new Decimal(0),
        },
        
        effect: {
            
        },

        amtcap: new Decimal(50),
        formulaexp: new Decimal(308)

    }},
    color: "rgb(114, 114, 114)",
    glowColor: "rgb(255, 0, 0)",
    requires() {return new Decimal(0)}, // Can be a function that takes requirement increases into account
    resource: "%", // Name of prestige currency
    baseResource: "LP", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    update(diff) {
        player[this.layer].effect.lp = clickableEffect("%",11)
        player[this.layer].effect.a = clickableEffect("%",21)
        player[this.layer].effect["&"] = clickableEffect("%",31)
        player[this.layer].effect.b = clickableEffect("%",41)
        player[this.layer].effect.c = clickableEffect("%",51)
        player[this.layer].effect.d = clickableEffect("%",61)
        player[this.layer].effect.e = clickableEffect("%",71)
        player[this.layer].effect.f = clickableEffect("%",81)
        player[this.layer].effect.g = clickableEffect("%",91)
        player[this.layer].effect.h = clickableEffect("%",101)
        player[this.layer].effect.i = clickableEffect("%",111)
    },
    setvariables() {
        //formulaexp
        let exp = new Decimal(308)

        exp = exp.div(buyableEffect("%", 11))

        player[this.layer].formulaexp = exp




        //amtcap
        let cap = new Decimal(50)

        if (hasMilestone("%", 3)) cap = cap.add(25)
        if (hasMilestone("%", 5)) cap = cap.add(50)
        if (hasMilestone("%", 7)) cap = cap.add(75)
        if (hasMilestone("%", 9)) cap = cap.add(100)

        if (hasMilestone("E", 3)) cap = cap.add(200)
        player["%"].amtcap = cap

    },
    passiveGeneration() {
        function cangenerate() {
            let cangen = true


            return cangen
        }
        let pg = new Decimal(0)

        if (hasMilestone("%", 2)) pg = new Decimal(0.01)
        if (hasMilestone("%", 4)) pg = new Decimal(0.05)
        if (hasMilestone("%", 6)) pg = new Decimal(0.10)
        if (hasMilestone("%", 8)) pg = new Decimal(0.25)
        if (hasMilestone("%", 10)) pg = new Decimal(0.50)

        if (!cangenerate()) {
            pg = new Decimal(0)
        }
        return pg
    },
    getResetGain() {
        let req = new Decimal(player.points.add(1).log(10)).div(player[this.layer].formulaexp)




        req = req.times(buyableEffect("%", 12))
        return req
    },
    getNextAt() {
        let req = player.points

        return req
    },
    canReset() {
        try {
            return true
        }
        catch {
            return false
        }
    },
    exponent: 1, // Prestige currency exponent
    branches: ["I", "%"],
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        return exp
    },
    row: 9, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){
        if (hasMilestone("I", 1)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    infoboxes: {
        format: {
            title: "Perma",
        }
    },
    milestones: {
        1: {
            requirementDescription: "200 Total %",
            effectDescription: "Unlock Percension",
            unlocked() {return true},
            done() {return player[this.layer].total.gte(200)},
        },
        2: {
            requirementDescription: "First reset",
            effectDescription: "Generate 1% of your %",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(1)},
        },
        3: {
            requirementDescription: "Second reset",
            effectDescription: "+25 % cap",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(2)},
        },
        4: {
            requirementDescription: "Third reset",
            effectDescription: "Generate 5% of your %",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(3)},
        },
        5: {
            requirementDescription: "Fourth reset",
            effectDescription: "+50 % cap",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(4)},
        },
        6: {
            requirementDescription: "Fifth reset",
            effectDescription: "Generate 10% of your %",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(5)},
        },
        7: {
            requirementDescription: "Sixth reset",
            effectDescription: "+75 % cap",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(6)},
        },
        8: {
            requirementDescription: "Seventh reset",
            effectDescription: "Generate 25% of your %",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(7)},
        },
        9: {
            requirementDescription: "Eighth reset",
            effectDescription: "+100 % cap",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(8)},
        },
        10: {
            requirementDescription: "Ninth reset",
            effectDescription: "Generate 50% of your %",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(9)},
        },
        11: {
            requirementDescription: "Tenth reset",
            effectDescription: "Unlock C percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(10)},
        },
        12: {
            requirementDescription: "12 resets",
            effectDescription: "Unlock D percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(12)},
        },
        13: {
            requirementDescription: "14 resets",
            effectDescription: "Unlock E percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(14)},
        },
        14: {
            requirementDescription: "16 resets",
            effectDescription: "Unlock F percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(16)},
        },
        15: {
            requirementDescription: "18 resets",
            effectDescription: "Unlock G percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(18)},
        },
        16: {
            requirementDescription: "20 resets",
            effectDescription: "Unlock H percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(20)},
        },
        17: {
            requirementDescription: "25 resets",
            effectDescription: "Unlock I percent",
            unlocked() {return player["%"].totalpercension.gte(1)},
            done() {return player["%"].resets.gte(25)},
        },

        
        
    },
    buyables: {
        11: {
            title: "% formula booster",
            description() {return "% formula goes from log10(x+1)/"+format(player["%"].formulaexp.div(this.effect(new Decimal(getBuyableAmount("%",11)))))+" to log10(x+1)/"+format(player["%"].formulaexp.div(this.effect(new Decimal(getBuyableAmount("%",11)).add(1))))},
            purchaseLimit() {
                let limit = new Decimal(40)

                return limit.floor()
            },
            unlocked() {return player["%"].totalpercension.gte(1)},
            cost(x) {
                return new Decimal(1).add(x.div(10).floor())
            },
            display() {
                if (this.purchaseLimit() || !this.purchaseLimit() == Infinity) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " %%" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x" 
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " %%" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player[this.layer].percension.gte(this.cost())
            },
            buy() {
                if (player[this.layer].percension.sub(this.cost()).gte(0)){
                    player[this.layer].percension = player[this.layer].percension.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effect(x) {
                let eff = new Decimal(1.15).pow(x)
                return eff
            },
            style() {
                if (this.canAfford() && !getBuyableAmount(this.layer, this.id).eq(this.purchaseLimit())) {
                    x = {

                        backgroundColor: "lightblue"
                    }
                }
                else {
                    x = {
                    }
                }
                return x
            }
        },
        12: {
            title: "% Multiplier booster",
            description() {return "3x %"},
            purchaseLimit() {
                let limit = new Decimal(10)

                return limit.floor()
            },
            unlocked() {return player["%"].totalpercension.gte(1)},
            cost(x) {
                return new Decimal(2).pow(x.floor())
            },
            display() {
                if (this.purchaseLimit() || !this.purchaseLimit() == Infinity) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " %%" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x" 
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " %%" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player[this.layer].percension.gte(this.cost())
            },
            buy() {
                if (player[this.layer].percension.sub(this.cost()).gte(0)){
                    player[this.layer].percension = player[this.layer].percension.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effect(x) {
                let eff = new Decimal(3).pow(x)
                return eff
            },
            style() {
                if (this.canAfford() && !getBuyableAmount(this.layer, this.id).eq(this.purchaseLimit())) {
                    x = {

                        backgroundColor: "lightblue"
                    }
                }
                else {
                    x = {
                    }
                }
                return x
            }
        },


    },
    clickables: {
        "99991": {
            title() {
                return "Reset % for 1 %%"

            },
            canClick() {return player["%"].total.gte(200)},
            onClick() {
                if (player["%"].total.gt(200)) {
                    player["%"].boost.lp = new Decimal(0)
                    player["%"].boost.a = new Decimal(0)
                    player["%"].boost["&"] = new Decimal(0)
                    player["%"].boost.b = new Decimal(0)
                    player["%"].boost.c = new Decimal(0)
                    player["%"].boost.d = new Decimal(0)
                    player["%"].boost.e = new Decimal(0)
                    player["%"].boost.f = new Decimal(0)
                    player["%"].boost.g = new Decimal(0)
                    player["%"].boost.h = new Decimal(0)
                    player["%"].boost.i = new Decimal(0)
                    player["%"].total = new Decimal(0)
                    player["%"].points = new Decimal(0)

                    player["%"].percension = player["%"].percension.add(1)
                    player["%"].totalpercension = player["%"].totalpercension.add(1)
                    player["%"].resets = player["%"].resets.add(1)
                }
                else {
                    
                }

            },
            display() {
                return "<h4>You need 200 total % to reset<br>You are "+format(player["%"].total.div(200).times(100))+"% of the way there</h4>"
            },

            style() {
                if (this.canClick()) {
                    x = {
                        width: "250px",
                        backgroundColor: "lightblue"
                    }
                }
                else {
                    x = {
                        width: "250px",
                    }
                }
                return x
            }
        },
        11: {
            layerid: "lp",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock LP"
                }
                else {
                    return "Insert % into LP"
                }

            },
            requirement() {
                return player.I.infinities.gte(100)
            },
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 100 Infinities</h3>"
                }
                else {
                    return "Boosting LP gain exponent by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]


                let eff = x.add(1).log(1e9)



                if (x.gte(20)) {
                    eff = new Decimal(20).add(1).log(1e9).add(x.sub(20).add(1).log(1e50))
                }
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        21: {
            layerid: "a",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock A"
                }
                else {
                    return "Insert % into A"
                }

            },
            requirement() {
                return player.I.infinities.gte(250)
            },
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 250 Infinities</h3>"
                }
                else {
                    return "Every upgrade cap in the first 4 rows of A is increased by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = x.pow(1.2)

                if (x.gte(25)) {
                    eff = new Decimal(25).pow(1.2).add(x.sub(25).pow(0.5))
                }
                
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        31: {
            layerid: "&",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock &"
                }
                else {
                    return "Insert % into &"
                }

            },
            requirement() {
                return player.I.infinities.gte(500)
            },
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 500 Infinities</h3>"
                }
                else {
                    return "Increase ampersand gain by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = new Decimal(2).pow(x.add(1).log(1.01)).sub(1)


                if (x.gte(10)) {
                    let original = new Decimal(2).pow(new Decimal(10).add(1).log(1.01)).sub(1)
                    eff = original.times(x.add(1).log(1.01))
                }
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        41: {
            layerid: "b",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock B"
                }
                else {
                    return "Insert % into B"
                }

            },
            requirement() {
                return player.I.infinities.gte(1000)
            },
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 1000 Infinities</h3>"
                }
                else {
                    return "Every time a B buyable is bought (for the first 500 purchases), increase its effect by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = new Decimal(x).add(1).log(1e10).div(10)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        51: {
            layerid: "c",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock C"
                }
                else {
                    return "Insert % into C"
                }

            },
            requirement() {
                return player.I.infinities.gte(1500)
            },
            unlocked() {return hasMilestone("%", 11)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 1500 Infinities</h3>"
                }
                else {
                    return "Boost the cap of C upgrade Team Carry by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = new Decimal(x).pow(2).add(1).log(2).times(100)

                if (x.gte(10)) {
                    let original = new Decimal(10).pow(2).add(1).log(2).times(100)
                    eff = original.add(x.sub(9).log(3))
                }
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        61: {
            layerid: "d",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock D"
                }
                else {
                    return "Insert % into D"
                }

            },
            requirement() {
                return player.I.infinities.gte(2000)
            },
            unlocked() {return hasMilestone("%", 12)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 2000 Infinities</h3>"
                }
                else {
                    return "Boost D effect cap by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = x.pow(2)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        71: {
            layerid: "e",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock E"
                }
                else {
                    return "Insert % into E"
                }

            },
            requirement() {
                return player.I.infinities.gte(2500)
            },
            unlocked() {return hasMilestone("%", 13)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 2500 Infinities</h3>"
                }
                else {
                    return "Increase E energizer cap by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = x.div(100)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        81: {
            layerid: "f",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock F"
                }
                else {
                    return "Insert % into F"
                }

            },
            requirement() {
                return player.I.infinities.gte(3000)
            },
            unlocked() {return hasMilestone("%", 14)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 3000 Infinities</h3>"
                }
                else {
                    return "Energy Factory purchase limit is increased by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = x.div(200)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        91: {
            layerid: "g",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock G"
                }
                else {
                    return "Insert % into G"
                }

            },
            requirement() {
                return player.I.infinities.gte(3500)
            },
            unlocked() {return hasMilestone("%", 15)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 3500 Infinities</h3>"
                }
                else {
                    return "GPS exponent is boosted by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]


                let eff = x.add(1).log(1e6)



                if (x.gte(20)) {
                    eff = new Decimal(20).add(1).log(1e6).add(x.sub(20).add(1).log(1e10))
                }
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        101: {
            layerid: "h",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock H"
                }
                else {
                    return "Insert % into H"
                }

            },
            requirement() {
                return player.I.infinities.gte(4000)
            },
            unlocked() {return hasMilestone("%", 16)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 4000 Infinities</h3>"
                }
                else {
                    return "H cap is boosted by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]


                let eff = x.add(1).pow(0.3).log(1e2)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        111: {
            layerid: "i",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock I"
                }
                else {
                    return "Insert % into I"
                }

            },
            requirement() {
                return player.I.infinities.gte(5000)
            },
            unlocked() {return hasMilestone("%", 17)},
            canClick() {return player[this.layer].points.gt(0) && (player.I.infinities.gte(this.requirement()) || (player[this.layer].boostunlock[this.layerid])) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap) },
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].points = player[this.layer].points.sub(new Decimal(player[this.layer].amtcap).sub(player[this.layer].boost[this.layerid]))
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                        
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                        player[this.layer].points = new Decimal(0)
                    }
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 5000 Infinities</h3>"
                }
                else {
                    return "Infinity gain is boosted by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]


                let eff = x.div(10)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
    },
    tabFormat: {
        "Start": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", () => {
                    return "% effects are capped at "+player["%"].amtcap+" % for each layer"
                }],
                "blank",
                ["clickables", [1,2,3,4,5,6,7,8,9,10,11]],
                "upgrades",
                "blank",
                ["infobox", "format"],
            ],
    
            unlocked() {return true}
        },
        "Milestones": {
            content: [
                "main-display",
                "blank",
                "milestones",
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Percension": {
            content: [
                "main-display",
                ["display-text", function() { 
                    return 'You have <h2 style="color: lightblue; text-shadow: 0px 0px 10px lightblue; display: inline;">' + format(player[this.layer].percension, 2) + '</h2><span> %%</span>';
                }],
                "blank",
                "prestige-button",
                "blank",
                ["clickable", [99991]],
                "blank",
                "buyables",
            ],
    
            unlocked() {return hasMilestone("%", 1)}
        },
    },
})
